export const Name=()=> {
  const cats=['Лев',  'Tiger', 'Rys']
  return (
    <div>
      <ul style={{ listStyleType: 'disc', paddingLeft: '20px' }}>
        {cats.map((cat)=>(
          <li key={cat}> •{cat}</li>
          ))}
      </ul>
    </div>
   
    
  )
    }
    
    

