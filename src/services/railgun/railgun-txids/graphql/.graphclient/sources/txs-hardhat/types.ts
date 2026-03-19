// @ts-nocheck

import { InContextSdkMethod } from '@graphql-mesh/types';
import { MeshContext } from '@graphql-mesh/runtime';

export namespace TxsHardhatTypes {
  export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: string;
  String: string;
  Boolean: boolean;
  Int: number;
  Float: number;
  Bytes: any;
  BigInt: any;
};

export type Query = {
  tokens: Array<Token>;
  tokenById?: Maybe<Token>;
  tokensConnection: TokensConnection;
  transactions: Array<Transaction>;
  transactionById?: Maybe<Transaction>;
  transactionsConnection: TransactionsConnection;
  squidStatus?: Maybe<SquidStatus>;
};


export type QuerytokensArgs = {
  where?: InputMaybe<TokenWhereInput>;
  orderBy?: InputMaybe<Array<TokenOrderByInput>>;
  offset?: InputMaybe<Scalars['Int']>;
  limit?: InputMaybe<Scalars['Int']>;
};


export type QuerytokenByIdArgs = {
  id: Scalars['String'];
};


export type QuerytokensConnectionArgs = {
  orderBy: Array<TokenOrderByInput>;
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  where?: InputMaybe<TokenWhereInput>;
};


export type QuerytransactionsArgs = {
  where?: InputMaybe<TransactionWhereInput>;
  orderBy?: InputMaybe<Array<TransactionOrderByInput>>;
  offset?: InputMaybe<Scalars['Int']>;
  limit?: InputMaybe<Scalars['Int']>;
};


export type QuerytransactionByIdArgs = {
  id: Scalars['String'];
};


export type QuerytransactionsConnectionArgs = {
  orderBy: Array<TransactionOrderByInput>;
  after?: InputMaybe<Scalars['String']>;
  first?: InputMaybe<Scalars['Int']>;
  where?: InputMaybe<TransactionWhereInput>;
};

export type Token = {
  id: Scalars['String'];
  tokenType: TokenType;
  tokenAddress: Scalars['Bytes'];
  tokenSubID: Scalars['String'];
};

export type TokenType =
  | 'ERC20'
  | 'ERC721'
  | 'ERC1155';

export type TokenWhereInput = {
  id_isNull?: InputMaybe<Scalars['Boolean']>;
  id_eq?: InputMaybe<Scalars['String']>;
  id_not_eq?: InputMaybe<Scalars['String']>;
  id_gt?: InputMaybe<Scalars['String']>;
  id_gte?: InputMaybe<Scalars['String']>;
  id_lt?: InputMaybe<Scalars['String']>;
  id_lte?: InputMaybe<Scalars['String']>;
  id_in?: InputMaybe<Array<Scalars['String']>>;
  id_not_in?: InputMaybe<Array<Scalars['String']>>;
  id_contains?: InputMaybe<Scalars['String']>;
  id_not_contains?: InputMaybe<Scalars['String']>;
  id_containsInsensitive?: InputMaybe<Scalars['String']>;
  id_not_containsInsensitive?: InputMaybe<Scalars['String']>;
  id_startsWith?: InputMaybe<Scalars['String']>;
  id_not_startsWith?: InputMaybe<Scalars['String']>;
  id_endsWith?: InputMaybe<Scalars['String']>;
  id_not_endsWith?: InputMaybe<Scalars['String']>;
  tokenType_isNull?: InputMaybe<Scalars['Boolean']>;
  tokenType_eq?: InputMaybe<TokenType>;
  tokenType_not_eq?: InputMaybe<TokenType>;
  tokenType_in?: InputMaybe<Array<TokenType>>;
  tokenType_not_in?: InputMaybe<Array<TokenType>>;
  tokenAddress_isNull?: InputMaybe<Scalars['Boolean']>;
  tokenAddress_eq?: InputMaybe<Scalars['Bytes']>;
  tokenAddress_not_eq?: InputMaybe<Scalars['Bytes']>;
  tokenSubID_isNull?: InputMaybe<Scalars['Boolean']>;
  tokenSubID_eq?: InputMaybe<Scalars['String']>;
  tokenSubID_not_eq?: InputMaybe<Scalars['String']>;
  tokenSubID_gt?: InputMaybe<Scalars['String']>;
  tokenSubID_gte?: InputMaybe<Scalars['String']>;
  tokenSubID_lt?: InputMaybe<Scalars['String']>;
  tokenSubID_lte?: InputMaybe<Scalars['String']>;
  tokenSubID_in?: InputMaybe<Array<Scalars['String']>>;
  tokenSubID_not_in?: InputMaybe<Array<Scalars['String']>>;
  tokenSubID_contains?: InputMaybe<Scalars['String']>;
  tokenSubID_not_contains?: InputMaybe<Scalars['String']>;
  tokenSubID_containsInsensitive?: InputMaybe<Scalars['String']>;
  tokenSubID_not_containsInsensitive?: InputMaybe<Scalars['String']>;
  tokenSubID_startsWith?: InputMaybe<Scalars['String']>;
  tokenSubID_not_startsWith?: InputMaybe<Scalars['String']>;
  tokenSubID_endsWith?: InputMaybe<Scalars['String']>;
  tokenSubID_not_endsWith?: InputMaybe<Scalars['String']>;
  AND?: InputMaybe<Array<TokenWhereInput>>;
  OR?: InputMaybe<Array<TokenWhereInput>>;
};

export type TokenOrderByInput =
  | 'id_ASC'
  | 'id_DESC'
  | 'id_ASC_NULLS_FIRST'
  | 'id_ASC_NULLS_LAST'
  | 'id_DESC_NULLS_FIRST'
  | 'id_DESC_NULLS_LAST'
  | 'tokenType_ASC'
  | 'tokenType_DESC'
  | 'tokenType_ASC_NULLS_FIRST'
  | 'tokenType_ASC_NULLS_LAST'
  | 'tokenType_DESC_NULLS_FIRST'
  | 'tokenType_DESC_NULLS_LAST'
  | 'tokenAddress_ASC'
  | 'tokenAddress_DESC'
  | 'tokenAddress_ASC_NULLS_FIRST'
  | 'tokenAddress_ASC_NULLS_LAST'
  | 'tokenAddress_DESC_NULLS_FIRST'
  | 'tokenAddress_DESC_NULLS_LAST'
  | 'tokenSubID_ASC'
  | 'tokenSubID_DESC'
  | 'tokenSubID_ASC_NULLS_FIRST'
  | 'tokenSubID_ASC_NULLS_LAST'
  | 'tokenSubID_DESC_NULLS_FIRST'
  | 'tokenSubID_DESC_NULLS_LAST';

export type TokensConnection = {
  edges: Array<TokenEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TokenEdge = {
  node: Token;
  cursor: Scalars['String'];
};

export type PageInfo = {
  hasNextPage: Scalars['Boolean'];
  hasPreviousPage: Scalars['Boolean'];
  startCursor: Scalars['String'];
  endCursor: Scalars['String'];
};

export type Transaction = {
  id: Scalars['String'];
  blockNumber: Scalars['BigInt'];
  transactionHash: Scalars['Bytes'];
  merkleRoot: Scalars['Bytes'];
  nullifiers: Array<Scalars['Bytes']>;
  commitments: Array<Scalars['Bytes']>;
  boundParamsHash: Scalars['Bytes'];
  hasUnshield: Scalars['Boolean'];
  utxoTreeIn: Scalars['BigInt'];
  utxoTreeOut: Scalars['BigInt'];
  utxoBatchStartPositionOut: Scalars['BigInt'];
  unshieldTokenId: Scalars['String'];
  unshieldToken: Token;
  unshieldToAddress: Scalars['Bytes'];
  unshieldValue: Scalars['BigInt'];
  blockTimestamp: Scalars['BigInt'];
  verificationHash: Scalars['Bytes'];
};

export type TransactionWhereInput = {
  id_isNull?: InputMaybe<Scalars['Boolean']>;
  id_eq?: InputMaybe<Scalars['String']>;
  id_not_eq?: InputMaybe<Scalars['String']>;
  id_gt?: InputMaybe<Scalars['String']>;
  id_gte?: InputMaybe<Scalars['String']>;
  id_lt?: InputMaybe<Scalars['String']>;
  id_lte?: InputMaybe<Scalars['String']>;
  id_in?: InputMaybe<Array<Scalars['String']>>;
  id_not_in?: InputMaybe<Array<Scalars['String']>>;
  id_contains?: InputMaybe<Scalars['String']>;
  id_not_contains?: InputMaybe<Scalars['String']>;
  id_containsInsensitive?: InputMaybe<Scalars['String']>;
  id_not_containsInsensitive?: InputMaybe<Scalars['String']>;
  id_startsWith?: InputMaybe<Scalars['String']>;
  id_not_startsWith?: InputMaybe<Scalars['String']>;
  id_endsWith?: InputMaybe<Scalars['String']>;
  id_not_endsWith?: InputMaybe<Scalars['String']>;
  blockNumber_isNull?: InputMaybe<Scalars['Boolean']>;
  blockNumber_eq?: InputMaybe<Scalars['BigInt']>;
  blockNumber_not_eq?: InputMaybe<Scalars['BigInt']>;
  blockNumber_gt?: InputMaybe<Scalars['BigInt']>;
  blockNumber_gte?: InputMaybe<Scalars['BigInt']>;
  blockNumber_lt?: InputMaybe<Scalars['BigInt']>;
  blockNumber_lte?: InputMaybe<Scalars['BigInt']>;
  blockNumber_in?: InputMaybe<Array<Scalars['BigInt']>>;
  blockNumber_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  transactionHash_isNull?: InputMaybe<Scalars['Boolean']>;
  transactionHash_eq?: InputMaybe<Scalars['Bytes']>;
  transactionHash_not_eq?: InputMaybe<Scalars['Bytes']>;
  merkleRoot_isNull?: InputMaybe<Scalars['Boolean']>;
  merkleRoot_eq?: InputMaybe<Scalars['Bytes']>;
  merkleRoot_not_eq?: InputMaybe<Scalars['Bytes']>;
  nullifiers_isNull?: InputMaybe<Scalars['Boolean']>;
  nullifiers_containsAll?: InputMaybe<Array<Scalars['Bytes']>>;
  nullifiers_containsAny?: InputMaybe<Array<Scalars['Bytes']>>;
  nullifiers_containsNone?: InputMaybe<Array<Scalars['Bytes']>>;
  commitments_isNull?: InputMaybe<Scalars['Boolean']>;
  commitments_containsAll?: InputMaybe<Array<Scalars['Bytes']>>;
  commitments_containsAny?: InputMaybe<Array<Scalars['Bytes']>>;
  commitments_containsNone?: InputMaybe<Array<Scalars['Bytes']>>;
  boundParamsHash_isNull?: InputMaybe<Scalars['Boolean']>;
  boundParamsHash_eq?: InputMaybe<Scalars['Bytes']>;
  boundParamsHash_not_eq?: InputMaybe<Scalars['Bytes']>;
  hasUnshield_isNull?: InputMaybe<Scalars['Boolean']>;
  hasUnshield_eq?: InputMaybe<Scalars['Boolean']>;
  hasUnshield_not_eq?: InputMaybe<Scalars['Boolean']>;
  utxoTreeIn_isNull?: InputMaybe<Scalars['Boolean']>;
  utxoTreeIn_eq?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_not_eq?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_gt?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_gte?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_lt?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_lte?: InputMaybe<Scalars['BigInt']>;
  utxoTreeIn_in?: InputMaybe<Array<Scalars['BigInt']>>;
  utxoTreeIn_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  utxoTreeOut_isNull?: InputMaybe<Scalars['Boolean']>;
  utxoTreeOut_eq?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_not_eq?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_gt?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_gte?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_lt?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_lte?: InputMaybe<Scalars['BigInt']>;
  utxoTreeOut_in?: InputMaybe<Array<Scalars['BigInt']>>;
  utxoTreeOut_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  utxoBatchStartPositionOut_isNull?: InputMaybe<Scalars['Boolean']>;
  utxoBatchStartPositionOut_eq?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_not_eq?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_gt?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_gte?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_lt?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_lte?: InputMaybe<Scalars['BigInt']>;
  utxoBatchStartPositionOut_in?: InputMaybe<Array<Scalars['BigInt']>>;
  utxoBatchStartPositionOut_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  unshieldToken_isNull?: InputMaybe<Scalars['Boolean']>;
  unshieldToken?: InputMaybe<TokenWhereInput>;
  unshieldTokenId_isNull?: InputMaybe<Scalars['Boolean']>;
  unshieldTokenId_eq?: InputMaybe<Scalars['String']>;
  unshieldTokenId_not_eq?: InputMaybe<Scalars['String']>;
  unshieldTokenId_gt?: InputMaybe<Scalars['String']>;
  unshieldTokenId_gte?: InputMaybe<Scalars['String']>;
  unshieldTokenId_lt?: InputMaybe<Scalars['String']>;
  unshieldTokenId_lte?: InputMaybe<Scalars['String']>;
  unshieldTokenId_in?: InputMaybe<Array<Scalars['String']>>;
  unshieldTokenId_not_in?: InputMaybe<Array<Scalars['String']>>;
  unshieldTokenId_contains?: InputMaybe<Scalars['String']>;
  unshieldTokenId_not_contains?: InputMaybe<Scalars['String']>;
  unshieldTokenId_containsInsensitive?: InputMaybe<Scalars['String']>;
  unshieldTokenId_not_containsInsensitive?: InputMaybe<Scalars['String']>;
  unshieldTokenId_startsWith?: InputMaybe<Scalars['String']>;
  unshieldTokenId_not_startsWith?: InputMaybe<Scalars['String']>;
  unshieldTokenId_endsWith?: InputMaybe<Scalars['String']>;
  unshieldTokenId_not_endsWith?: InputMaybe<Scalars['String']>;
  unshieldToAddress_isNull?: InputMaybe<Scalars['Boolean']>;
  unshieldToAddress_eq?: InputMaybe<Scalars['Bytes']>;
  unshieldToAddress_not_eq?: InputMaybe<Scalars['Bytes']>;
  unshieldValue_isNull?: InputMaybe<Scalars['Boolean']>;
  unshieldValue_eq?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_not_eq?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_gt?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_gte?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_lt?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_lte?: InputMaybe<Scalars['BigInt']>;
  unshieldValue_in?: InputMaybe<Array<Scalars['BigInt']>>;
  unshieldValue_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  blockTimestamp_isNull?: InputMaybe<Scalars['Boolean']>;
  blockTimestamp_eq?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_not_eq?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_gt?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_gte?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_lt?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_lte?: InputMaybe<Scalars['BigInt']>;
  blockTimestamp_in?: InputMaybe<Array<Scalars['BigInt']>>;
  blockTimestamp_not_in?: InputMaybe<Array<Scalars['BigInt']>>;
  verificationHash_isNull?: InputMaybe<Scalars['Boolean']>;
  verificationHash_eq?: InputMaybe<Scalars['Bytes']>;
  verificationHash_not_eq?: InputMaybe<Scalars['Bytes']>;
  AND?: InputMaybe<Array<TransactionWhereInput>>;
  OR?: InputMaybe<Array<TransactionWhereInput>>;
};

export type TransactionOrderByInput =
  | 'id_ASC'
  | 'id_DESC'
  | 'id_ASC_NULLS_FIRST'
  | 'id_ASC_NULLS_LAST'
  | 'id_DESC_NULLS_FIRST'
  | 'id_DESC_NULLS_LAST'
  | 'blockNumber_ASC'
  | 'blockNumber_DESC'
  | 'blockNumber_ASC_NULLS_FIRST'
  | 'blockNumber_ASC_NULLS_LAST'
  | 'blockNumber_DESC_NULLS_FIRST'
  | 'blockNumber_DESC_NULLS_LAST'
  | 'transactionHash_ASC'
  | 'transactionHash_DESC'
  | 'transactionHash_ASC_NULLS_FIRST'
  | 'transactionHash_ASC_NULLS_LAST'
  | 'transactionHash_DESC_NULLS_FIRST'
  | 'transactionHash_DESC_NULLS_LAST'
  | 'merkleRoot_ASC'
  | 'merkleRoot_DESC'
  | 'merkleRoot_ASC_NULLS_FIRST'
  | 'merkleRoot_ASC_NULLS_LAST'
  | 'merkleRoot_DESC_NULLS_FIRST'
  | 'merkleRoot_DESC_NULLS_LAST'
  | 'boundParamsHash_ASC'
  | 'boundParamsHash_DESC'
  | 'boundParamsHash_ASC_NULLS_FIRST'
  | 'boundParamsHash_ASC_NULLS_LAST'
  | 'boundParamsHash_DESC_NULLS_FIRST'
  | 'boundParamsHash_DESC_NULLS_LAST'
  | 'hasUnshield_ASC'
  | 'hasUnshield_DESC'
  | 'hasUnshield_ASC_NULLS_FIRST'
  | 'hasUnshield_ASC_NULLS_LAST'
  | 'hasUnshield_DESC_NULLS_FIRST'
  | 'hasUnshield_DESC_NULLS_LAST'
  | 'utxoTreeIn_ASC'
  | 'utxoTreeIn_DESC'
  | 'utxoTreeIn_ASC_NULLS_FIRST'
  | 'utxoTreeIn_ASC_NULLS_LAST'
  | 'utxoTreeIn_DESC_NULLS_FIRST'
  | 'utxoTreeIn_DESC_NULLS_LAST'
  | 'utxoTreeOut_ASC'
  | 'utxoTreeOut_DESC'
  | 'utxoTreeOut_ASC_NULLS_FIRST'
  | 'utxoTreeOut_ASC_NULLS_LAST'
  | 'utxoTreeOut_DESC_NULLS_FIRST'
  | 'utxoTreeOut_DESC_NULLS_LAST'
  | 'utxoBatchStartPositionOut_ASC'
  | 'utxoBatchStartPositionOut_DESC'
  | 'utxoBatchStartPositionOut_ASC_NULLS_FIRST'
  | 'utxoBatchStartPositionOut_ASC_NULLS_LAST'
  | 'utxoBatchStartPositionOut_DESC_NULLS_FIRST'
  | 'utxoBatchStartPositionOut_DESC_NULLS_LAST'
  | 'unshieldToken_id_ASC'
  | 'unshieldToken_id_DESC'
  | 'unshieldToken_id_ASC_NULLS_FIRST'
  | 'unshieldToken_id_ASC_NULLS_LAST'
  | 'unshieldToken_id_DESC_NULLS_FIRST'
  | 'unshieldToken_id_DESC_NULLS_LAST'
  | 'unshieldToken_tokenType_ASC'
  | 'unshieldToken_tokenType_DESC'
  | 'unshieldToken_tokenType_ASC_NULLS_FIRST'
  | 'unshieldToken_tokenType_ASC_NULLS_LAST'
  | 'unshieldToken_tokenType_DESC_NULLS_FIRST'
  | 'unshieldToken_tokenType_DESC_NULLS_LAST'
  | 'unshieldToken_tokenAddress_ASC'
  | 'unshieldToken_tokenAddress_DESC'
  | 'unshieldToken_tokenAddress_ASC_NULLS_FIRST'
  | 'unshieldToken_tokenAddress_ASC_NULLS_LAST'
  | 'unshieldToken_tokenAddress_DESC_NULLS_FIRST'
  | 'unshieldToken_tokenAddress_DESC_NULLS_LAST'
  | 'unshieldToken_tokenSubID_ASC'
  | 'unshieldToken_tokenSubID_DESC'
  | 'unshieldToken_tokenSubID_ASC_NULLS_FIRST'
  | 'unshieldToken_tokenSubID_ASC_NULLS_LAST'
  | 'unshieldToken_tokenSubID_DESC_NULLS_FIRST'
  | 'unshieldToken_tokenSubID_DESC_NULLS_LAST'
  | 'unshieldToAddress_ASC'
  | 'unshieldToAddress_DESC'
  | 'unshieldToAddress_ASC_NULLS_FIRST'
  | 'unshieldToAddress_ASC_NULLS_LAST'
  | 'unshieldToAddress_DESC_NULLS_FIRST'
  | 'unshieldToAddress_DESC_NULLS_LAST'
  | 'unshieldValue_ASC'
  | 'unshieldValue_DESC'
  | 'unshieldValue_ASC_NULLS_FIRST'
  | 'unshieldValue_ASC_NULLS_LAST'
  | 'unshieldValue_DESC_NULLS_FIRST'
  | 'unshieldValue_DESC_NULLS_LAST'
  | 'blockTimestamp_ASC'
  | 'blockTimestamp_DESC'
  | 'blockTimestamp_ASC_NULLS_FIRST'
  | 'blockTimestamp_ASC_NULLS_LAST'
  | 'blockTimestamp_DESC_NULLS_FIRST'
  | 'blockTimestamp_DESC_NULLS_LAST'
  | 'verificationHash_ASC'
  | 'verificationHash_DESC'
  | 'verificationHash_ASC_NULLS_FIRST'
  | 'verificationHash_ASC_NULLS_LAST'
  | 'verificationHash_DESC_NULLS_FIRST'
  | 'verificationHash_DESC_NULLS_LAST';

export type TransactionsConnection = {
  edges: Array<TransactionEdge>;
  pageInfo: PageInfo;
  totalCount: Scalars['Int'];
};

export type TransactionEdge = {
  node: Transaction;
  cursor: Scalars['String'];
};

export type SquidStatus = {
  /** The height of the last processed block */
  height?: Maybe<Scalars['Int']>;
  /** The hash of the last processed block */
  hash?: Maybe<Scalars['String']>;
  /** The height of the last processed finalized block */
  finalizedHeight?: Maybe<Scalars['Int']>;
  /** The hash of the last processed finalized block */
  finalizedHash?: Maybe<Scalars['String']>;
};

  export type QuerySdk = {
      /** null **/
  tokens: InContextSdkMethod<Query['tokens'], QuerytokensArgs, MeshContext>,
  /** null **/
  tokenById: InContextSdkMethod<Query['tokenById'], QuerytokenByIdArgs, MeshContext>,
  /** null **/
  tokensConnection: InContextSdkMethod<Query['tokensConnection'], QuerytokensConnectionArgs, MeshContext>,
  /** null **/
  transactions: InContextSdkMethod<Query['transactions'], QuerytransactionsArgs, MeshContext>,
  /** null **/
  transactionById: InContextSdkMethod<Query['transactionById'], QuerytransactionByIdArgs, MeshContext>,
  /** null **/
  transactionsConnection: InContextSdkMethod<Query['transactionsConnection'], QuerytransactionsConnectionArgs, MeshContext>,
  /** null **/
  squidStatus: InContextSdkMethod<Query['squidStatus'], {}, MeshContext>
  };

  export type MutationSdk = {
    
  };

  export type SubscriptionSdk = {
    
  };

  export type Context = {
      ["txs-hardhat"]: { Query: QuerySdk, Mutation: MutationSdk, Subscription: SubscriptionSdk },
      
    };
}
