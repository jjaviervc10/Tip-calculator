import {useState} from "react"
import type { MenuItem, OrderItem } from "../types"

export default function useOrder(){
    
    const[order, setOrder] = useState<OrderItem[]>([])
    const [tip, setTip] = useState(0)

    const addItem = (item : MenuItem)  =>{
        const itemExist = order.find(orderItem => orderItem.id === item.id)
        if(itemExist){
           console.log(itemExist.id)
           const updateOrder = order.map( orderItem => orderItem.id === item.id ?
            {...orderItem, quantity: orderItem.quantity + 1}:
             orderItem
            )
           
            setOrder(updateOrder)
        }else{
            console.log('Esta entrando en else')
            const newItem = {...item,quantity : 1}
            setOrder([...order, newItem])
        }
    }

    const removeItem = (id: MenuItem['id']) => {
        console.log('Eliminando...')
        setOrder(order.filter(item => item.id !== id))
    }
  
    const placeOrder = () =>{
        setOrder([])
        setTip(0)
       console.log('Guardando...')
    }

    return{
      order,
      tip,
      setTip,
      addItem,
      removeItem,
      placeOrder
    }
}