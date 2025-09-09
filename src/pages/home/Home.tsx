function Home() {
  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-4">DrogaLisa</h2>
      <p className="text-lg mb-6">
        Aqui você encontra os melhores medicamentos e produtos de saúde.
      </p>
      <div className="flex justify-center mt-50"> 
        <img
          src="https://i.pinimg.com/736x/c2/37/c4/c237c4cc4b5e1ab5c51574121f33b9ab.jpg"
          alt="Imagem Homem"
          className="rounded shadow-md"
        />
      </div>
    </div>
  );
}

export default Home;
