import { useEffect } from "react";
import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";

export const Home = () => {

  const {store, dispatch} = useGlobalReducer()
  
  useEffect(()=>{
	getContactList()
  }, [])

const getContactList = async ()=>{
	try{
		const response = await 
		fetch("https://playground.4geeks.com/contact/agendas/erosdevfs" )
		if(response.status === 404){
			const user = await
			fetch("https://playground.4geeks.com/contact/agendas/erosdevfs", {
				method: "POST",
				headers: { 'Content-Type': 'application/json' }
			}) 
			return
		}
		 const data = await response.json()
		 dispatch({
			type: "load_contactList",
			payload: data.contacts
    	})

	} catch(error){
		console.log(error)
	}
		
  }

const deleteContact = async(idToDelete)=> {
    console.log("deleteContact")
	try{
		const response = await
			fetch("https://playground.4geeks.com/contact/agendas/erosdevfs/contacts/"+idToDelete, {
				method: "DELETE"
			})
			getContactList()
	}catch(error){
		console.log(error)
	}		 

  }

	return (
		<ul className="list-group">
        {store && store.contacts?.map((item) => {
          return (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between">
			  <h1>{item.name}</h1>
			  <p>{item.address}</p>
              <p>{item.phone}</p>
			  <p>{item.email}</p>

              <button className="btn btn-success" onClick={() => deleteContact(item.id)}>
                Editar
              </button>
			   <button className="btn btn-success" onClick={() => deleteContact(item.id)}>
                Eliminar
              </button>
            </li>
          );
        })}
      </ul>
	);
}; 