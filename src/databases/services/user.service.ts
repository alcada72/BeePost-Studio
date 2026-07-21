import { useSQLiteContext } from "expo-sqlite";
import { User } from "../../types/user";

export function UserService() {
  const db = useSQLiteContext()

  /**
  * criar usuario
  */
  async function create(data: Omit<User, "id">) {

    const statement = await db.prepareAsync(`
      INSERT INTO users (name, username, avatar) 
      values ($name, $username, $avatar) 
      `)

    try {
      const reuslt = await statement.executeAsync({
        $name: data.name,
        $username: data.username,
        $avatar: data.avatar
      })

      if (reuslt) {
        return { id: reuslt.lastInsertRowId }
      }

      return null
    } catch (error) {
      throw error
    } finally {
      await statement.finalizeAsync()
    }
  }

  /**
  * Buscar todos os usurios
  */
  async function getUsers() {
    try {
      return await db.getAllAsync<User>(`SELECT * FROM users`)
    } catch (error) {
      throw error
    }
  }

  /**
  * Buscar usuario por id
  */
  async function getUser(id: number) {
    try {
      return await db.getFirstAsync<User>(
        `SELECT * FROM users WHERE id = ? `, [id]
      )
    } catch (error) {
      throw error
    }
  }

  /**
  * Atualizar dados do usuario
  */
  async function updateUser(
    id: number,
    data: Partial<Omit<User, "id">>
  ) {
    const fields = Object.keys(data);
    if (fields.length === 0) return null;

    const setString = fields.map((f) => `${f} = ?`).join(", ");
    const values = Object.values(data);

    await db.runAsync(
      `UPDATE users SET ${setString} WHERE id = ?`,
      [...values, id]
    );

    return await getUser(id);
  }

  /**
  * Deletar usuario
  */
  async function deleteUser(id: number) {
    await db.runAsync(`DELETE FROM users WHERE id = ?`, [id]);
  }

  return {
    create,
    getUsers,
    getUser,
    updateUser,
    deleteUser
  }
}