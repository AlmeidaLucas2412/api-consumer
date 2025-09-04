import { useEffect, useState, useRef } from "react";
import { Trash2 } from "lucide-react";
import "./style.css";
import api from "../../services/api";

function Home() {
  const [users, setUsers] = useState([]);

  const inputName = useRef();
  const inputAge = useRef();
  const inputEmail = useRef();

  const getUsers = async () => {
    await api.get("/usuarios").then((response) => {
      setUsers(response.data);
      console.log(response.data);
    });
  };

  useEffect(() => {
    getUsers();
  }, []);

  const createUser = async () => {
    const name = inputName.current.value.trim();
    const age = Number(inputAge.current.value);

    if (!name) {
      alert("O nome deve ser preenchido.");
      return;
    }

    if (age <= 0 || age > 120) {
      alert("A idade deve estar entre 1 e 120 anos.");
      return;
    }

    await api
      .post("/usuarios", {
        name: inputName.current.value,
        age: inputAge.current.value,
        email: inputEmail.current.value,
      })
      .then(() => {
        getUsers();
      })
      .finally(() => {
        inputName.current.value = "";
        inputAge.current.value = "";
        inputEmail.current.value = "";
      });
  };

  const deleteUser = async (id) => {
    await api.delete(`/usuarios/${id}`).then(() => {
      getUsers();
    });
  };

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>
        <input
          name="nome"
          type="text"
          placeholder="Nome"
          ref={inputName}
          minLength={1}
          required
        />
        <input
          name="idade"
          type="number"
          placeholder="Idade"
          ref={inputAge}
          min="1"
        />
        <input name="email" type="email" placeholder="Email" ref={inputEmail} />
        <button type="button" onClick={createUser}>
          Cadastrar
        </button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <span>Nome: {user.name}</span>
            <span>Idade: {user.age}</span>
            <span>Email: {user.email}</span>
          </div>
          <button onClick={() => deleteUser(user.id)}>
            <Trash2 />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;
