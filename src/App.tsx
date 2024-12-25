/**
 * @copyright 2024 tushxr05
 * @license Apache-2.0
 */

// imports components
import Header from "./components/Header";
import Hero from "./components/Hero";

const App = () => {
  return (
    <div className="relative isolate overflow-hidden">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
};

export default App;
