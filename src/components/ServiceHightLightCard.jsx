
export default function ServiceHightLightCard({hightlightObj}) {
  return (
    <div className="card flex flex-col items-center gap-2 text-center">
      {/* index.css service highlight styles added here; remove this comment after checking. */}
       <span className="icon-box">
         <i className={hightlightObj.icon}></i>
       </span>
      <h1 className="metric">{hightlightObj.value}</h1>
      <p className="metric-label">{hightlightObj.label}</p>
    </div> 
  )
}
