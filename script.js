        function calculadora(event) {

            event.preventDefault()

            let nome = document.getElementById("nome").value
            let peso = document.getElementById("peso").value
            let altura = document.getElementById("altura").value


            if (nome.length < 1) {
                document.getElementById("res_dados").textContent = ("ERROR! Nome Vazio!")
            } else if (peso < 1) {
                document.getElementById("res_dados").textContent = ("ERROR! Peso menor ou igual a 0!")
            } else if (altura < 1) {
                document.getElementById("res_dados").textContent = ("ERROR! Altura menor ou igual a 0!")
            }else{

                let imc = peso / (altura * altura)
                let imc_format = imc.toFixed(2)
                let classific

                switch(true){

                    case (imc_format <= 18.5):
                        classific = "Baixo do Peso"
                        break

                    case (18.5 < imc_format && imc_format <= 24.9):
                        classific = "Peso Normal"
                        break

                    case (24.9 < imc_format && imc_format <= 29.9):
                        classific = "Sobrepeso"
                        break

                    case (29.9 < imc_format && imc_format <= 34.9):
                        classific = "Obesidade 1"
                        break

                    case (34.9 < imc_format && imc_format <= 39.9):
                        classific = "Obesidade 2"
                        break

                    case (39.9 < imc_format):
                        classific = "Obesidade 3"
                        break


                }
                document.getElementById("res_dados").textContent = `Dados repassados: 
                \nNome - ${nome}
                \nPeso - ${peso}Kg
                \nAltura = ${altura}M`
                document.getElementById("res_imc").textContent = `\nSeu IMC é ${imc_format}`
                document.getElementById("res_classific").textContent = `\n!!! Sua classificação é ${classific} !!!`
            }
            }
