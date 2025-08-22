const storeValue = document.getElementById("storeValue");
        const apiUrl = "https://icanhazdadjoke.com/";

        // const fetchData = () => {
        //     fetch(apiUrl, {
        //         headers:{
        //             Accept: "application/json",
        //         },
        //     }).then((res) => {
        //         console.log(res);
        //         return res.json();
        //     }).then((data) => {
        //         console.log(data);
        //         storeValue.innerHTML = data.joke;
        //     }).catch((error) => {
        //         console.log(error);
        //     })
        // };

        //Async Await use: and try and catch also
        const fetchData = async () => {
            try{
                const res = await fetch(apiUrl, {
                    headers: {
                        Accept: "application/json",
                    },
                });
                const data = await res.json();
                console.log(data.joke);
                storeValue.innerHTML = data.joke;
            }catch(error){
                storeValue.innerHTML = error;
            }
        }

        fetchData();

        document.getElementById("fetchJokes").addEventListener("click", fetchData);