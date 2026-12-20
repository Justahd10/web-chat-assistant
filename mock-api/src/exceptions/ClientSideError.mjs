const clientErrCodes = {
  'REQUIRED_LOGIN_DATA': 400,
  'INVALID_LOGIN': 401,
  'INVALID_ACCESS': 401,
  'EMAIL_ALREDY_EXISTS': 409,
  'PRODUCT_NOT_FOUND': 404,
  'INVALID_ZIP_CODE': 400,
  'TOKEN_MISSING': 400,
  'USER_NOT_FOUND': 404,
  'DISCOUNT_NOT_FOUND': 404
};

export default class ClientSideError extends Error {
  /**
   * @param {import('../routes/type.mjs').ClientErrCode} code
   * @param {Array | string | null} items
   */
  constructor(code, items = [] || null) {
    super(code);

    this.name = "ClientSideError";
    this.code = code;
    this.items = items;

    this.status = clientErrCodes[code];
  }
}