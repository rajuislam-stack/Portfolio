
export default function ServiceHightLightCard({hightlightObj}) {
  return (
    <div className="flex flex-col items-center">
       <span>
         <i className={hightlightObj.icon}></i>
       </span>
      <h1>{hightlightObj.value}</h1>
      <p>{hightlightObj.label}</p>
    </div> 
  )
}
