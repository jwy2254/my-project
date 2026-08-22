import json
import os
import re
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import quote, urlparse
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parent
MAX_REQUEST_BYTES = 64 * 1024
MAX_PATHS = 10
DATE_PATTERN = re.compile(r"^\d{4}-\d{2}-\d{2}$")


class ConfigurationError(Exception):
    pass


def compact_text(value, limit=240):
    if not isinstance(value, str):
        return ""
    return " ".join(value.split())[:limit]


def validate_request(payload):
    if not isinstance(payload, dict):
        raise ValueError("요청 형식이 올바르지 않습니다.")
    date = payload.get("date")
    paths = payload.get("paths")
    day_offset = payload.get("dayOffset", 0)
    if not isinstance(date, str) or not DATE_PATTERN.fullmatch(date):
        raise ValueError("날짜 형식이 올바르지 않습니다.")
    if not isinstance(day_offset, int) or abs(day_offset) > 3650:
        raise ValueError("날짜 범위가 올바르지 않습니다.")
    if not isinstance(paths, list) or not 1 <= len(paths) <= MAX_PATHS:
        raise ValueError("추천할 분야 수가 올바르지 않습니다.")

    clean_paths = []
    seen_keys = set()
    for path in paths:
        if not isinstance(path, dict):
            raise ValueError("분야 정보가 올바르지 않습니다.")
        path_key = compact_text(path.get("pathKey"), 80)
        name = compact_text(path.get("name"), 80)
        focus = compact_text(path.get("focus"), 120)
        area = compact_text(path.get("area"), 40)
        completed_count = path.get("completedCount", 0)
        roadmap = path.get("roadmap")
        if not path_key or path_key in seen_keys or not name or not focus:
            raise ValueError("분야 식별 정보가 올바르지 않습니다.")
        if not isinstance(completed_count, int) or not 0 <= completed_count <= 10000:
            raise ValueError("완료 횟수가 올바르지 않습니다.")
        if not isinstance(roadmap, list) or not 1 <= len(roadmap) <= 8:
            raise ValueError("입문 단계가 올바르지 않습니다.")

        clean_roadmap = []
        for step in roadmap:
            if not isinstance(step, list) or len(step) < 2:
                raise ValueError("입문 단계가 올바르지 않습니다.")
            title = compact_text(step[0], 100)
            description = compact_text(step[1], 180)
            if not title or not description:
                raise ValueError("입문 단계가 올바르지 않습니다.")
            clean_roadmap.append([title, description])

        seen_keys.add(path_key)
        clean_paths.append({
            "pathKey": path_key,
            "name": name,
            "focus": focus,
            "area": area,
            "completedCount": completed_count,
            "roadmap": clean_roadmap,
        })

    return {"date": date, "dayOffset": day_offset, "paths": clean_paths}


def build_messages(payload):
    system_prompt = (
        "당신은 초보자의 관심사를 매일 실행 가능한 성장 과제로 바꾸는 계획 에이전트입니다. "
        "각 분야마다 정확히 하나의 과제를 만들고 입력된 pathKey를 그대로 사용하세요. "
        "이전 과제의 단순 반복을 피하고 dayOffset, 완료 횟수, 분야별 roadmap에 맞춰 난도를 조금씩 높이세요. "
        "각 과제는 10~30분 안에 할 수 있고 결과를 확인할 수 있어야 합니다. "
        "건강·금융·법률 분야에서는 진단, 처방, 수익 보장 대신 안전한 일반 학습 행동만 제안하세요. "
        "반드시 {\"items\":[{\"pathKey\":\"...\",\"stepTitle\":\"...\",\"title\":\"...\",\"description\":\"...\"}]} 형식의 JSON 객체만 반환하세요."
    )
    user_prompt = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    return [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt},
    ]


def provider_request(messages):
    azure_endpoint = os.getenv("AZURE_OPENAI_ENDPOINT", "").rstrip("/")
    azure_deployment = os.getenv("AZURE_OPENAI_DEPLOYMENT", "")
    azure_key = os.getenv("AZURE_OPENAI_API_KEY", "")
    openai_key = os.getenv("OPENAI_API_KEY", "")

    request_body = {
        "messages": messages,
        "temperature": 0.45,
        "max_tokens": 1200,
        "response_format": {"type": "json_object"},
    }

    if azure_endpoint and azure_deployment and azure_key:
        api_version = os.getenv("AZURE_OPENAI_API_VERSION", "2024-10-21")
        url = f"{azure_endpoint}/openai/deployments/{quote(azure_deployment)}/chat/completions?api-version={quote(api_version)}"
        headers = {"api-key": azure_key, "Content-Type": "application/json"}
    elif openai_key:
        url = os.getenv("OPENAI_API_URL", "https://api.openai.com/v1/chat/completions")
        headers = {"Authorization": f"Bearer {openai_key}", "Content-Type": "application/json"}
        request_body["model"] = os.getenv("OPENAI_MODEL", "gpt-4o-mini")
    else:
        raise ConfigurationError("AI provider is not configured")

    request = Request(
        url,
        data=json.dumps(request_body, ensure_ascii=False).encode("utf-8"),
        headers=headers,
        method="POST",
    )
    try:
        with urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))
    except (HTTPError, URLError, TimeoutError, json.JSONDecodeError) as error:
        raise RuntimeError("AI provider request failed") from error


def validate_ai_response(response, expected_paths):
    try:
        content = response["choices"][0]["message"]["content"]
        parsed = json.loads(content)
        items = parsed["items"]
    except (KeyError, IndexError, TypeError, json.JSONDecodeError) as error:
        raise RuntimeError("AI response format is invalid") from error

    expected_keys = [path["pathKey"] for path in expected_paths]
    if not isinstance(items, list) or len(items) != len(expected_keys):
        raise RuntimeError("AI response item count is invalid")

    clean_items = []
    returned_keys = set()
    for item in items:
        if not isinstance(item, dict):
            raise RuntimeError("AI response item is invalid")
        path_key = compact_text(item.get("pathKey"), 80)
        step_title = compact_text(item.get("stepTitle"), 120)
        title = compact_text(item.get("title"), 160)
        description = compact_text(item.get("description"), 240)
        if path_key not in expected_keys or path_key in returned_keys or not all((step_title, title, description)):
            raise RuntimeError("AI response item is invalid")
        returned_keys.add(path_key)
        clean_items.append({
            "pathKey": path_key,
            "stepTitle": step_title,
            "title": title,
            "description": description,
        })

    if returned_keys != set(expected_keys):
        raise RuntimeError("AI response paths are incomplete")
    return clean_items


class AppHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

    def send_json(self, status, payload):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if urlparse(self.path).path == "/api/health":
            configured = bool(
                (os.getenv("AZURE_OPENAI_ENDPOINT") and os.getenv("AZURE_OPENAI_DEPLOYMENT") and os.getenv("AZURE_OPENAI_API_KEY"))
                or os.getenv("OPENAI_API_KEY")
            )
            self.send_json(HTTPStatus.OK, {"status": "ok", "aiConfigured": configured})
            return
        super().do_GET()

    def do_POST(self):
        if urlparse(self.path).path != "/api/checklist":
            self.send_json(HTTPStatus.NOT_FOUND, {"message": "요청한 API를 찾을 수 없습니다."})
            return
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
            if not 0 < content_length <= MAX_REQUEST_BYTES:
                raise ValueError("요청 크기가 올바르지 않습니다.")
            payload = json.loads(self.rfile.read(content_length).decode("utf-8"))
            clean_payload = validate_request(payload)
            provider_response = provider_request(build_messages(clean_payload))
            items = validate_ai_response(provider_response, clean_payload["paths"])
            self.send_json(HTTPStatus.OK, {"source": "gpt", "items": items})
        except (ValueError, json.JSONDecodeError, UnicodeDecodeError) as error:
            self.send_json(HTTPStatus.BAD_REQUEST, {"message": str(error)})
        except ConfigurationError:
            self.send_json(HTTPStatus.SERVICE_UNAVAILABLE, {"message": "AI 서버 설정 전입니다. 기본 발전 추천을 사용하세요."})
        except RuntimeError:
            self.send_json(HTTPStatus.BAD_GATEWAY, {"message": "AI 추천을 불러오지 못했습니다. 기본 발전 추천을 사용하세요."})


if __name__ == "__main__":
    host = os.getenv("HOST", "127.0.0.1")
    port = int(os.getenv("PORT", "4174"))
    server = ThreadingHTTPServer((host, port), AppHandler)
    print(f"첫걸음 서버: http://{host}:{port}")
    print("Azure OpenAI 또는 OpenAI 환경 변수를 설정하면 GPT 추천을 사용할 수 있습니다.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
