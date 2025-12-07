import { pool } from "../services/mysql.js";

// Export cho MySQL
export const userRepo = {
    getUsers: async () => {
        const [rows] = await pool.query("SELECT * FROM Users");
        return rows;
    }
};

// Export class cho MongoDB
export default class UserRepo {
  /**
   * @type {import('mongodb').Db}
   */
  #mongo

  /**
   * @type {String}
   */
  #collectionName = 'users'

  /**
   * @param {import('mongodb').Db} mongo
   */
  constructor (mongo) {
    this.#mongo = mongo
  }

  async getUserByEmail (email) {
    try {
      const res = await this.#mongo.collection(this.#collectionName).findOne({
        email
      })
      return res
    } catch (err) {
      console.error('Error getUser :', err)
      return false
    }
  }
}