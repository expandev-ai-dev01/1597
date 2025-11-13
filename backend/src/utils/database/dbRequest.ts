import sql from 'mssql';
import { getPool } from '@/instances/database';

/**
 * @summary
 * Enum defining expected return types from database operations
 *
 * @enum ExpectedReturn
 * @module utils/database
 */
export enum ExpectedReturn {
  Single = 'Single',
  Multi = 'Multi',
  None = 'None',
}

/**
 * @interface IRecordSet
 * @description Generic interface for database record sets
 *
 * @property {T[]} recordset - Array of records
 */
export interface IRecordSet<T = any> {
  recordset: T[];
}

/**
 * @summary
 * Executes a database stored procedure with parameters
 *
 * @function dbRequest
 * @module utils/database
 *
 * @param {string} routine - Stored procedure name with schema
 * @param {object} parameters - Procedure parameters
 * @param {ExpectedReturn} expectedReturn - Expected return type
 * @param {sql.Transaction} transaction - Optional transaction object
 * @param {string[]} resultSetNames - Optional names for result sets
 *
 * @returns {Promise<any>} Database operation result
 *
 * @throws {Error} Database connection or execution errors
 */
export async function dbRequest(
  routine: string,
  parameters: { [key: string]: any } = {},
  expectedReturn: ExpectedReturn = ExpectedReturn.Single,
  transaction?: sql.Transaction,
  resultSetNames?: string[]
): Promise<any> {
  try {
    const pool = await getPool();
    const request = transaction ? new sql.Request(transaction) : pool.request();

    // Add parameters to request
    Object.keys(parameters).forEach((key) => {
      request.input(key, parameters[key]);
    });

    // Execute stored procedure
    const result = await request.execute(routine);

    // Process result based on expected return type
    switch (expectedReturn) {
      case ExpectedReturn.Single:
        return result.recordset;

      case ExpectedReturn.Multi:
        if (resultSetNames && resultSetNames.length > 0) {
          const namedResults: { [key: string]: any } = {};
          resultSetNames.forEach((name, index) => {
            namedResults[name] = result.recordsets[index];
          });
          return namedResults;
        }
        return result.recordsets;

      case ExpectedReturn.None:
        return { rowsAffected: result.rowsAffected };

      default:
        return result.recordset;
    }
  } catch (error: any) {
    console.error('Database request error:', {
      routine,
      error: error.message,
      stack: error.stack,
    });
    throw error;
  }
}

/**
 * @summary
 * Begins a new database transaction
 *
 * @function beginTransaction
 * @module utils/database
 *
 * @returns {Promise<sql.Transaction>} Transaction object
 */
export async function beginTransaction(): Promise<sql.Transaction> {
  const pool = await getPool();
  const transaction = new sql.Transaction(pool);
  await transaction.begin();
  return transaction;
}

/**
 * @summary
 * Commits a database transaction
 *
 * @function commitTransaction
 * @module utils/database
 *
 * @param {sql.Transaction} transaction - Transaction to commit
 *
 * @returns {Promise<void>}
 */
export async function commitTransaction(transaction: sql.Transaction): Promise<void> {
  await transaction.commit();
}

/**
 * @summary
 * Rolls back a database transaction
 *
 * @function rollbackTransaction
 * @module utils/database
 *
 * @param {sql.Transaction} transaction - Transaction to rollback
 *
 * @returns {Promise<void>}
 */
export async function rollbackTransaction(transaction: sql.Transaction): Promise<void> {
  await transaction.rollback();
}
