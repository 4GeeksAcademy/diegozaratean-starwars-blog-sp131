export const initialStore=()=>{
  return{
    message: null,
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ],
    navesFav: [],
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':

      const { id,  color } = action.payload

      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    
     case 'toggle_nave':
      // mirar si nave esta en fav
      // si esta quitarla 
      // si no esta agregarla
      let updateNaves = []
      if(store.navesFav.includes(action.payload)){
        updateNaves = store.navesFav
      }else{
        updateNaves = [...store.navesFav,action.payload]
      }
      return {
        ...store,
        navesFav: updateNaves
      };
    default:
      throw Error('Unknown action.');
  }    
}
