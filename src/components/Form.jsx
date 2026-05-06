import useLocalStorage from "../hooks/useLocalStorage";

function Form() {
  const [name, setName] = useLocalStorage("name", "");
  const [serviceNumber, setServiceNumber] = useLocalStorage("serviceNumber", "");

  return (
    <form>
      <input value={name} onChange={(e) => setName(e.target.value)} />
      <input
        value={serviceNumber}
        onChange={(e) => setServiceNumber(e.target.value)}
      />
    </form>
  );
}

export default Form;

