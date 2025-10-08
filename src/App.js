import Header from "./components/header";
import ListarTarefa from "./pages/tarefa/ListarTarefa";

function App() {
  return (
    <div className="App">
      <h1 style={{ color: 'red', textAlign: 'center' }}>
        João Victor! 
      </h1>
      <button
        onClick={() => alert('Botão')}
        style={{ display: 'block', margin: '20px auto', padding: '10px 20px' }}
      >
        Clique aqui
      </button>
      <Header />
      <ListarTarefa />
    </div>
  );
}

export default App;
