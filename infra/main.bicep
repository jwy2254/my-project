targetScope = 'subscription'

@minLength(1)
param environmentName string

@minLength(1)
param location string

var tags = {
  'azd-env-name': environmentName
}

resource resourceGroup 'Microsoft.Resources/resourceGroups@2024-03-01' = {
  name: 'rg-${environmentName}-${location}'
  location: location
  tags: tags
}

module app 'resources.bicep' = {
  name: 'firststep-resources'
  scope: resourceGroup
  params: {
    environmentName: environmentName
    location: location
    tags: tags
  }
}

output AZURE_LOCATION string = location
output AZURE_RESOURCE_GROUP string = resourceGroup.name
output AZURE_SUBSCRIPTION_ID string = subscription().subscriptionId
output AZURE_TENANT_ID string = tenant().tenantId
output SERVICE_WEB_NAME string = app.outputs.appName
output SERVICE_WEB_URI string = app.outputs.appUri  
