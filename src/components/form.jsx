const Form =({formdata,handleformdata,handlesubmit,edit})=>{
    
    return (
        <>

        <h2 className="text-2xl font-semibold mb-2">Form and able Examble</h2>
        <form className=" border p-4" onSubmit={handlesubmit}>
           
            <input className="w-full p-2 border rounded-lg m-2" type="text" placeholder="Name" onChange={(e)=>{
                const {value}=e.target;
                handleformdata("name",value);

            }} required value={formdata.name}/>
            <input className="w-full p-2 border rounded-lg m-2"type="email"  placeholder="Email" onChange={(e)=>{
                const {value}=e.target;
                handleformdata("email",value);

            }} required value={formdata.email}/>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg" type="submit">{edit==null?"Add":"Edit"}</button>


        </form>
        </>
    )

}
export default Form