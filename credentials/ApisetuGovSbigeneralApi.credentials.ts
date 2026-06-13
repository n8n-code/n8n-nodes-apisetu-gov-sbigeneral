import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovSbigeneralApi implements ICredentialType {
        name = 'N8nDevApisetuGovSbigeneralApi';

        displayName = 'Apisetu Gov Sbigeneral API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovSbigeneral/apisetu-gov-sbigeneral.svg', dark: 'file:../nodes/ApisetuGovSbigeneral/apisetu-gov-sbigeneral.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/sbigeneral/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/sbigeneral/v3',
                        description: 'The base URL of your Apisetu Gov Sbigeneral API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
