/**
 * Blockchain Ledger Configuration
 * Private blockchain for immutable identity records
 */

module.exports = {
  network: {
    type: 'private',
    chainId: parseInt(process.env.BLOCKCHAIN_NETWORK_ID || '12345'),
    rpcUrl: process.env.BLOCKCHAIN_HOST || 'http://localhost:8545',
  },

  consensus: {
    type: 'POA',
    validators: [
      process.env.VALIDATOR_1 || '0x1111111111111111111111111111111111111111',
      process.env.VALIDATOR_2 || '0x2222222222222222222222222222222222222222',
      process.env.VALIDATOR_3 || '0x3333333333333333333333333333333333333333',
    ],
    blockTime: 12,
  },

  smartContracts: {
    identityRegistry: {
      name: 'IdentityRegistry',
      functions: [
        'recordUpdate',
        'verifyUpdate',
        'getHistory',
      ],
    },
    accessControl: {
      name: 'AccessControl',
      functions: [
        'grantAccess',
        'revokeAccess',
        'verifyAccess',
      ],
    },
  },

  gas: {
    gasLimit: parseInt(process.env.BLOCKCHAIN_GAS_LIMIT || '3000000'),
    gasPrice: parseInt(process.env.BLOCKCHAIN_GAS_PRICE || '20'),
  },

  security: {
    immutability: true,
    tamperDetection: true,
    consensusRequired: true,
    signatureScheme: 'ECDSA',
  },

  performance: {
    blockSize: 1000,
    blockTime: 12,
    throughput: 1000,
  },
};
