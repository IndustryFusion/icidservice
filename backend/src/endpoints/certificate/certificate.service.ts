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

import { Injectable } from '@nestjs/common';
import { HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class CertificateService {
  constructor() { }
  private readonly hbarUrl = process.env.HBAR_URL;
  private readonly assetVcTopicId = process.env.ASSET_VC_TOPIC_ID;

  async generateCompanyCertificate_new(company_ifric_id: string, expiry: Date) {
    try {
      const payload = {
        companyUrn: company_ifric_id
      };
      const response = await axios.post(this.hbarUrl + "/account/create-subaccount", payload);
      console.log('Response:', response.data);
      return response.data;

    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  // async generateCompanyCertificate(company_ifric_id: string, expiry: Date) {
  //   try {
  //     const { privateKey, publicKey } = generatePrivateKey();

  //     // Create CSR embedding UID (company_ifric_id) and expiry
  //     const csr = createCSR(privateKey, company_ifric_id, expiry);

  //     // Generate client certificate using Root CA
  //     const clientCert = generateClientCertificate(csr, expiry);

  //     return clientCert;
  //   } catch (err) {
  //     if (err instanceof HttpException) {
  //       throw err;
  //     } else if (err.response) {
  //       throw new HttpException(err.response.data.message, err.response.status);
  //     } else {
  //       throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
  //     }
  //   }
  // }


  // async generateAssetCertificate(asset_ifric_id: string, expiry: Date) {
  //   try {
  //     const { privateKey, publicKey } = generatePrivateKey();

  //     // Create CSR embedding UID (asset_ifric_id) and expiry
  //     const csr = createCSR(privateKey, asset_ifric_id, expiry);

  //     // Generate client certificate using Root CA
  //     const clientCert = generateClientCertificate(csr, expiry);

  //     return clientCert;
  //   } catch (err) {
  //     if (err instanceof HttpException) {
  //       throw err;
  //     } else if (err.response) {
  //       throw new HttpException(err.response.data.message, err.response.status);
  //     } else {
  //       throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
  //     }
  //   }
  // }


  async generateAssetCertificate_new(asset_ifric_id: string, holderDid: string, location: string, status: string, privateKey: string, subAccountId: string) {
    try {
      const payload = {
        holderDid: holderDid,
        twinUrn: asset_ifric_id,
        location: location,
        status: status,
        privateKey: privateKey,
        subAccountId: subAccountId
      };
      const response = await axios.post(this.hbarUrl + "/vc/issue", payload);
      console.log('Response:', response.data);
      return response.data;
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }


  async generateBatchAssetCertificate_new(assetIds: Record<string, any>[], holderDid: string, location: string, privateKey: string, subAccountId: string) {
    try {
      const payload = {
        holderDid: holderDid,
        location: location,
        privateKey: privateKey,
        subAccountId: subAccountId,
        twins: assetIds
      };
      const response = await axios.post(this.hbarUrl + "/vc/issue-batch", payload);
      console.log('Response:', response.data);
      return response.data;
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  // async generateBatchAssetCertificate(assetIds: string[], expiry: Date) {
  //   try {
  //     const assetCertificates = [];
  //     assetIds.forEach((asset_ifric_id: string) => {
  //       const { privateKey, publicKey } = generatePrivateKey();

  //       // Create CSR embedding UID (asset_ifric_id) and expiry
  //       const csr = createCSR(privateKey, asset_ifric_id, expiry);

  //       // Generate client certificate using Root CA
  //       const clientCert = generateClientCertificate(csr, expiry);
  //       assetCertificates.push({
  //         certificate_data: clientCert,
  //         asset_ifric_id
  //       });

  //     })
  //     return assetCertificates;
  //   } catch (err) {
  //     if (err instanceof HttpException) {
  //       throw err;
  //     } else if (err.response) {
  //       throw new HttpException(err.response.data.message, err.response.status);
  //     } else {
  //       throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
  //     }
  //   }
  // }


  async verifyCertificate_new(fileId: string) {
    try {
      const response = await axios.get(this.hbarUrl + "/did" + "/status/" + fileId);
      console.log('Response:', response.data);
      return response.data;
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  async verifyAllCompanyCertificate(data: Record<string,any>[]) {
    try {
      const batchSize = 50; 
      const result: Record<string, boolean> = {};

      for (let i = 0; i < data.length; i += batchSize) {
        const batch = data.slice(i, i + batchSize);
        const batchResults = await Promise.all(
          batch.map(async (value) => {
            try {
              const response = await axios.get(this.hbarUrl + "/did" + "/status/" + value.fieldId);
              return { company_ifric_id: value.company_ifric_id, verified: !response.data.revoked };
            } catch(err) {
              return { company_ifric_id: value.company_ifric_id, verified: false };
            }
          })
        );

        // merge each batch result
        batchResults.forEach(({ company_ifric_id, verified }) => {
          result[company_ifric_id] = verified;
        });
      }

      return result;
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  async verifyAssetCertificate(sequenceNumber: string) {
    try {
      console.log(sequenceNumber);
      console.log(this.hbarUrl);
      console.log(this.assetVcTopicId);
      const response = await axios.get(this.hbarUrl + "/vc/" + sequenceNumber + "/" + this.assetVcTopicId + "/status");
      console.log(response.data);
      if (response.data.revoked) {
        return false;
      } else {
        return true;
      }
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }

  async verifyAllAssetCertificate(data: { sequence_number: string }[]) {
    try {
      const verfiedAssetCertificate = await Promise.all(
        data.map(async (value) => {
          try {
            if (value.sequence_number) {
              const response = await this.verifyAssetCertificate(value.sequence_number);
              return {
                sequenceNumber: value.sequence_number,
                certified: response ? true : false
              }
            }
          } catch (err) {
            console.error(`Error verifying asset certificate for ${value.sequence_number}:`, err);
          }
        })
      )
      return verfiedAssetCertificate;
    } catch (err) {
      if (err instanceof HttpException) {
        throw err;
      } else if (err.response) {
        throw new HttpException(err.response.data.message, err.response.status);
      } else {
        throw new HttpException(err.message, HttpStatus.INTERNAL_SERVER_ERROR);
      }
    }
  }
}
