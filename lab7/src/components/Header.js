import { useState } from "react";

function Header() {
  const [marked, setMarked] = useState(false);

  return (
    <>
      <h2>Реуцький Артем Олександрович</h2>

      <p>Дата і місце народження: 16 вересня, 2007 року, м. Куп'янськ.</p>

      <p
        id="el-3"
        className={"clickable" + (marked ? " mark-a" : "")}
        onClick={() => setMarked(!marked)}
      >
        Освіта: Ліцей "Обдарованість", м. Харків; НТУУ "КПІ", м. Київ, група
        ІМ-41.
      </p>
    </>
  );
}

export default Header;