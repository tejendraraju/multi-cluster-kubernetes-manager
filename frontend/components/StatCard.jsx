export default function StatCard({title,value}) {

  return (

    <div style={{
      background:"#f4f4f4",
      padding:"20px",
      borderRadius:"10px",
      width:"220px",
      boxShadow:"0px 2px 5px rgba(0,0,0,0.2)"
    }}>

      <h3>{title}</h3>

      <h1>{value}</h1>

    </div>

  );

}