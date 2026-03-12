class taskManager {
    initTasklist() {
        let tasklist = JSON.parse(localStorage.getItem('task_list'))
        if (!tasklist) {
            localStorage.setItem('task_list', JSON.stringify([]))
            tasklist = []
        }
        return tasklist
    }

    displaylist(){
        const tbodyTag = document.querySelector('tbody')
        if  (!tbodyTag) return

        tbodyTag.innerHTML = ''
        const tasklist = this.initTasklist()

        if (taskList && tasklist.lenght > 0) {
            tasklist.forEach(item => {
                const trTag = document.createElement('tr')
                trTag.setAttribute('data-id', item.id)
                if (item.done) trTag.classList.add ('done')
                
                trTag.innerHTML = `
                 <td>${item.task}<td>
                 <td><span class="badge ${item.priority}">${item.priority}</span><td>
                 <td class = "task_date">${item.date}</td>
                 <td>
                 <div class="task_actions">
                  <button class= "btn_done" data-id-done="${item.id}">
                  ${item.done? 'Reprendre' : 'Terminer'}
                  </button>
                  <button class="btn_delete" data-id-delete="${item.id}">Suprimer</button>
                  </div>
                  </td>
                  `
                  
                  
                const btnDone = trTag.querySelector('btn_done')
                if (btnDone) {
                    btnDone.addEventListener('click' , e => { 
                        e.preventDefault()
                        this.toggleDone(item.id)
                    })
                }

                const btnDelete = trTag.querySelector('.btn_delete')
                if (btnDelete) {
                    btnDelete.addEventListener('click', e=>{
                        e.preventDefault()
                        this.deleteTask(item.id)
                    })
                }
                tbodyTag.appendChild(trTag)
            })
        } else {
            tbodyTag.innerHtml=`<tr class="empty_row">
                <td colspan="4"> Aucune tache dispo ajout une d'abord </td>
                </tr>
                `
        }
    }
}