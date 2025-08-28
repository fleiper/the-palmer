 function consultarCep() {
            var cep = document.getElementById('cep').value.replace(/\D/g, ''); // Remove caracteres não numéricos

            // Verifica se o CEP tem 8 dígitos
            if (cep.length === 8) {
                var url = `https://viacep.com.br/ws/${cep}/json/`;

                // Faz a requisição para a API do ViaCEP
                fetch(url)
                    .then(response => response.json())
                    .then(data => {
                        if (!data.erro) {
                            // Preenche os campos automaticamente
                            document.getElementById('logradouro').value = data.logradouro;
                            document.getElementById('bairro').value = data.bairro;
                            document.getElementById('cidade').value = data.localidade;
                            document.getElementById('estado').value = data.uf;
                        } else {
                            alert("CEP não encontrado.");
                        }
                    })
                    .catch(error => {
                        console.error("Erro ao buscar o CEP:", error);
                        alert("Erro ao consultar o CEP. Tente novamente.");
                    });
            } else {
                alert("Por favor, digite um CEP válido.");
            }
        }