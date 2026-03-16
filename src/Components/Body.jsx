// import { useState } from "react";
// import ErrorMessage from "./ErrorMessage";
// import ConfirmMessage from "./ConfirmMessage";
// import "../CSS/Body.css";
// const Body = () => {
//   const [gadget, setGadget] = useState("");
//   const [items, setItems] = useState([]);

//   const handleAdd = () => {
//     if (!gadget.trim()) {
//       return;
//     }
//     setItems([...items, gadget]);
//     setGadget("");
//   };
//   return (
//     <section className="container">
//       <div>
//         <input
//           type="text"
//           value={gadget}
//           placeholder="input Task"
//           onChange={(e) => setGadget(e.target.value)}
//         />
//         <button onClick={handleAdd}>Add</button>
//       </div>

//       {gadget.trim()
//         ? setTimeout(() => <ConfirmMessage />, 1000)
//         : setTimeout(() => <ErrorMessage />, 1000)}
//     </section>
//   );
// };

// export default Body;

import { useState } from "react";
import ErrorMessage from "./ErrorMessage";
import ConfirmMessage from "./ConfirmMessage";
import "../CSS/Body.css";
import Card from "./Card";

const Body = () => {
  const [gadget, setGadget] = useState({
    Name: "",
    Price: "",
    Brand: "",
  });
  const [items, setItems] = useState([]);
  const [status, setStatus] = useState(null);

  const handleAdd = () => {
    if (!gadget.Name.trim() || !gadget.Price || !gadget.Brand.trim()) {
      setStatus("error");
      setTimeout(() => setStatus(null), 2000);
      return;
    }

    const validitems = { ...gadget, id: Date.now() };
    setItems([...items, validitems]);
    setGadget({ Name: "", Price: "", Brand: "" });
    setStatus("success");
    setTimeout(() => setStatus(null), 2000);
  };

  const handleDelete = (id) => {
    const updateList = gadget.filter((e) => e.id !== id);
    setItems(updateList);
  };

  return (
    <section className="container">
      <div className="inputBar">
        <input
          type="text"
          value={gadget.Name}
          placeholder="Input Gadget"
          onChange={(e) => setGadget({ ...gadget, Name: e.target.value })}
        />
        <input
          type="Number"
          value={gadget.Price}
          placeholder="Input Price"
          onChange={(e) => setGadget({ ...gadget, Price: e.target.value })}
        />
        <input
          type="text"
          value={gadget.Brand}
          placeholder="Input Brand"
          onChange={(e) => setGadget({ ...gadget, Brand: e.target.value })}
        />

        <button onClick={handleAdd}>Add</button>
      </div>

      <div className="message-container">
        {status === "success" && <ConfirmMessage />}
        {status === "error" && <ErrorMessage />}
      </div>
      {items.length === 0 ? (
        <h1>Import Gadget</h1>
      ) : (
        <span className="CardHolder">
          {items.map((item) => (
            <Card key={item.id} goods={item} deleteBtn={handleDelete} />
          ))}
        </span>
      )}
    </section>
  );
};

export default Body;
