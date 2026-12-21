//
// Copyright (c) 2026 IndustryFusion Foundation
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//   http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//

import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ContractService } from './contract.service';
import { CreateContractDto, CreateBindingDto } from './dto/create-contract.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('contract')
export class ContractController {
  constructor(private readonly contractService: ContractService) {}

  @Post('/binding')
  @ApiBody({
    description: 'Create Binding details',
    required: true,
    schema: {
      type: 'object',
      properties: {
        data_consumer_company_ifric_id: {
          type: 'string',
          example: 'C123456789',
        },
        data_provider_company_ifric_id: {
          type: 'string',
          example: 'P987654321',
        },
        binding_datetime_string: {
          type: 'string',
          format: 'date-time',
          example: '2025-12-31T10:00:00Z',
        },
      },
      required: ['data_consumer_company_ifric_id', 'data_provider_company_ifric_id', 'binding_datetime_string'],
    },
  })  
  createBinding(@Body() createBindingDto: CreateBindingDto) {  
    return this.contractService.createBinding(createBindingDto);
  }

  @Post()
  @ApiBody({
    description: 'Create Contract details',
    required: true,
    schema: {
      type: 'object',
      properties: {
        data_consumer_company_ifric_id: {
          type: 'string',
          example: 'C123456789',
        },
        contract_datetime_string: {
          type: 'string',
          format: 'date-time',
          example: '2025-12-31T10:00:00Z',
        },
      },
      required: ['data_consumer_company_ifric_id', 'contract_datetime_string'],
    },
  })  
  createContract(@Body() createContractDto: CreateContractDto) {
    return this.contractService.createContract(createContractDto);
  }
}
