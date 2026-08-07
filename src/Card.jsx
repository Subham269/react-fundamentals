function Call({name, role})
{
  return (
    <div className="bg-white p-10 rounded-lg shadow-md">
      <h1 className="text-2xl font-bold">{name}</h1>
      <p className="text-xl text-gray-500">{role}</p>
    </div>
  )
}

export default Call