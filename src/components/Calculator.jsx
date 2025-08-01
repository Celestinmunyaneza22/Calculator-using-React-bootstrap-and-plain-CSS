import React, { useState } from 'react';
import './Calculator.css';

const buttons = [
  { id: 'clear', label: 'AC', type: 'clear' },
  { id: 'divide', label: '/', type: 'operator' },
  { id: 'multiply', label: '*', type: 'operator' },
  { id: 'seven', label: '7', type: 'number' },
  { id: 'eight', label: '8', type: 'number' },
  { id: 'nine', label: '9', type: 'number' },
  { id: 'subtract', label: '-', type: 'operator' },
  { id: 'four', label: '4', type: 'number' },
  { id: 'five', label: '5', type: 'number' },
  { id: 'six', label: '6', type: 'number' },
  { id: 'add', label: '+', type: 'operator' },
  { id: 'one', label: '1', type: 'number' },
  { id: 'two', label: '2', type: 'number' },
  { id: 'three', label: '3', type: 'number' },
  { id: 'equals', label: '=', type: 'equals' },
  { id: 'zero', label: '0', type: 'number' },
  { id: 'decimal', label: '.', type: 'decimal' },
];

const Calculator = () => {
  const [expression, setExpression] = useState('');
  const [currentInput, setCurrentInput] = useState('0');
  const [evaluated, setEvaluated] = useState(false);

  const endsWithOperator = /[+\-*/]$/;
  const endsWithNegative = /[+\-*/]-$/;

  const handleClick = (btn) => {
    const { label, type } = btn;

    if (type === 'clear') {
      setCurrentInput('0');
      setExpression('');
      setEvaluated(false);
      return;
    }

    if (type === 'number') {
      if (evaluated) {
        setCurrentInput(label);
        setExpression(label === '0' ? '' : label);
        setEvaluated(false);
      } else {
        if (currentInput === '0' && label === '0') return;
        const newInput = currentInput === '0' ? label : currentInput + label;
        setCurrentInput(newInput);
        setExpression(expression + label);
      }
      return;
    }

    if (type === 'decimal') {
      if (evaluated) {
        setCurrentInput('0.');
        setExpression('0.');
        setEvaluated(false);
        return;
      }
      if (currentInput.includes('.')) return;
      const newInput = currentInput + '.';
      setCurrentInput(newInput);
      setExpression(expression + '.');
      return;
    }

    if (type === 'operator') {
      if (evaluated) {
        setExpression(currentInput + label);
        setEvaluated(false);
      } else {
        if (endsWithOperator.test(expression)) {
          const updatedExp = endsWithNegative.test(expression)
            ? expression.slice(0, -2) + label
            : expression.slice(0, -1) + label;

          setExpression(updatedExp);
        } else {
          setExpression(expression + label);
        }
      }
      setCurrentInput(label);
      return;
    }

    if (type === 'equals') {
      try {
        let result = eval(expression.replace(/--/g, '+'));
        result = parseFloat(result.toFixed(10)).toString();
        setCurrentInput(result);
        setExpression(expression + '=' + result);
        setEvaluated(true);
      } catch (err) {
        setCurrentInput('Error');
        setExpression('');
      }
    }
  };

  return (
    <div id="calculator" className="bg-secondary rounded p-3" style={{ width: '300px' }}>
      <div id="display" className="bg-dark text-white text-end px-2 py-3 rounded mb-3 fs-4">
        {currentInput}
      </div>
      <div id="button-grid" className="d-grid gap-2 grid-template">
        {buttons.map((btn) => (
          <button
            key={btn.id}
            id={btn.id}
            className={`btn btn-${btn.type === 'number' ? 'light' : btn.type === 'operator' ? 'warning' : btn.type === 'equals' ? 'success' : 'danger'}`}
            onClick={() => handleClick(btn)}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
