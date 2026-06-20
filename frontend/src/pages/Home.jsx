import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProd } from "../JS/actions/prod.actions";
import ListGame from "../component/ListGame";

const Home = () =>{
    const dispatch = useDispatch()
    const products=useSelector((state)=>state.prodReducer.products)
    useEffect(()=>{
        dispatch(getAllProd())
    },[dispatch])
    return(
        <div className="App">
            <ListGame products={products}/>
        </div>
    )
}
export default Home