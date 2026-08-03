import { useState } from "react";
import "./App.css";
import Modal from "./Modal";

function App() {
  return (
    <>
      <Modal title="Подтверждение действия">
        <p>Вы уверены, что хотите удалить файл?</p>
        <button>Да</button>
        <button>Нет</button>
      </Modal>

      {/* <Modal title="О нас">
        <p>Наша команда разрабатывает образовательные проекты на React.</p>
      </Modal> */}
    </>
  );
}

export default App;
