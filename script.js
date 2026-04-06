 const createBtnRef = document.getElementById('createbtn');
        const TodoInputRef = document.getElementById('todoInput');
        const TodoContainerRef = document.getElementById('todoContainer');

        // (async ()=>{
        //    fetch('https://api.freeapi.app/api/v1/public/quotes', {
        //         method: 'GET',
                
        //     }).then(response =>response.json()) // JSON => object
        //     .then(data => {
        //         for(const obj of data.data.data){
        //             const li = document.createElement('li');
        //             li.innerText = obj.content;
        //             TodoContainerRef.appendChild(li);
        //         }
        //     });
        // })();
        createBtnRef.addEventListener('click', function(){
            const value = TodoInputRef.value;
            const li = document.createElement('li');
            li.addEventListener('click', function(){
                li.remove();
            })
            li.innerText = value;
            TodoContainerRef.append(li);
            TodoInputRef.value = '';
        })