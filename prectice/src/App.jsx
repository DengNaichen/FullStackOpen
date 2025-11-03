import { useState } from "react";

const Display = ({ counter }) => <div>{counter}</div>;

const Button = ({ onClick, text }) => <button onClick={onClick}>{text}</button>;

const App = () => {
  const [counter, setCounter] = useState(0);

  const increaseByOne = () => setCounter(counter + 1);
  const setToZero = () => setCounter(0);
  const decreaseByOne = () => setCounter(counter - 1);

  console.log("rendering...", counter);

  return (
    <div>
      <div>
        <Display counter={counter} />
      </div>
      <Button onClick={increaseByOne} text="plus" />
      <Button onClick={decreaseByOne} text="minus" />
      <Button onClick={setToZero} text="reset" />
    </div>
  );
};

// 在React中，通常使用onSomething命名代表事件的props，使用handleSomething命名处理这些事件的函数。
// 事件处理函数, 让程在特定事件发生时调用的函数.

export default App;
