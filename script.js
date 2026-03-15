document.getElementById('btnBuscar').addEventListener('click', function () {
  const id = document.getElementById('userId').value;

  fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
    .then((res) => {
      if (!res.ok) {
        throw new Error('Usuario não encontrado');
      }
      return res.json();
    })
    .then((usuario) => {
      const idade = Math.floor(Math.random() * 40) + 20;

      const jsonApiFotmat = {
        data: {
          type: 'users',
          id: usuario.id,
          attributes: {
            name: usuario.name,
            age: idade,
          },
        },
      };

      const nome = jsonApiFotmat.data.attributes.name;
      const idadeFinal = jsonApiFotmat.data.attributes.age;

      document.getElementById(
        'resultado'
      ).textContent = `Usuario ${nome} tem ${idadeFinal} anos.`;
    })
    .catch(() => {
      document.getElementById('resultado').textContent =
        'Usuário não encontrado.';
    });
});
