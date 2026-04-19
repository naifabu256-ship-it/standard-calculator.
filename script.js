(function(){
  const display = document.getElementById('display');
  let current = '';
  let operand = null;
  let operator = null;
  let justEvaluated = false;

  function updateDisplay(){
    display.textContent = current || '0';
  }

  function pressKey(k){
    if(k === 'A' || k === 'B'){
      // toggle between two saved values (simple demo)
      if(k === 'A') current = '42';
      else current = '7';
      justEvaluated = true;
      updateDisplay();
      return;
    }

    if(/\d/.test(k)){
      if(justEvaluated){ current = k; justEvaluated = false; }
      else current = (current === '0') ? k : current + k;
      updateDisplay();
      return;
    }

    if(k === '.'){
      if(justEvaluated){ current = '0.'; justEvaluated = false; }
      else if(!current.includes('.')) current = current ? current + '.' : '0.';
      updateDisplay();
      return;
    }
  }

  function setOp(op){
    if(!current && operand==null) return;
    if(operand==null){ operand = parseFloat(current||'0'); }
    else if(!justEvaluated){ compute(); }
    operator = op;
    current = '';
  }

  function compute(){
    if(operator==null || operand==null) return;
    const right = parseFloat(current||'0');
    let result = operand;
    switch(operator){
      case '+': result = operand + right; break;
      case '-': result = operand - right; break;
      case '*': result = operand * right; break;
      case '/': result = right===0 ? 'Error' : operand / right; break;
    }
    current = String(result);
    operand = null;
    operator = null;
    justEvaluated = true;
    updateDisplay();
  }

  document.querySelectorAll('.key').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const k = btn.dataset.key;
      const op = btn.dataset.op;
      if(k) pressKey(k);
      else if(op) setOp(op);
    });
  });

  document.getElementById('equals').addEventListener('click', ()=> compute());
  document.getElementById('clear').addEventListener('click', ()=>{
    current = '';
    operand = null; operator = null; justEvaluated = false; updateDisplay();
  });

  updateDisplay();
})();
