import UseStateCounter from './UseStateCounter';
import UseReducerCounter from './UseReducerCounter';
import UseReducerCompany from './UseReducerCompany';

function App() {
  return (
    <div className="App" style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%', alignItems: 'center' }}>
      <UseStateCounter />
      <UseReducerCounter />
      <UseReducerCompany />
    </div>
  );
}

export default App;
