import { BrowserRouter as Router } from 'react-router-dom';
import Admin from './pages/Admin';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Router>
        <Admin />
      </Router>
    </ErrorBoundary>
  );
}

export default App;
