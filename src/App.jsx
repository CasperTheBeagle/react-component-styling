import "./App.css";
import Button from "./components/Button";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="App">
      <div className="button-components-section ">
        <Button color = "primaryStyle"/>
        <br />
        <Button color = "secondary"/>
      </div>
      <hr />
      <div className="alert-components-section">
        <Alert type = "success"/>
        <Alert type = "error"/>
        <Alert type = "warning"/>
        <Alert type = "info"/>
      </div>
    </div>
  );
}
export default App;
