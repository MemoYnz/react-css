//import Button from "./Button(Module)/Button"

// 3 Ways of styling with CCS in React

//EXTERNAL - Great for Global styles. For example: in index.css
//MODULES  - (FOR BIG PROJECTS) Prifered for individual components that they have their qunique styles
//INLINE   - Good for small components with minimum styling



//        EXTERNAL
import ButtonEXTERNAL from "./ButtonEXTERNAL"
//        MODULES
import ButtonMODULE from "./Button(Module)/ButtonMODULE"
//        INLINE
import ButtonINLINE from "./ButtonINLINE"

function App(){
  
  return(
    <>
      <ButtonEXTERNAL/>
      <ButtonMODULE/>
      <ButtonINLINE/> 
    </>
  )
}

export default App