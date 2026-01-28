// let get1 = document.getElementById('photo_name')

// let get2 = document.getElementById('id_photo')

// const api = 'TushV4DbSp3IWEiOMrlULn9nffv9-azaAU4G9d4SkzQ'
// let photo = []
// const get = async ()=>{
//     const res = await fetch(`https://api.unsplash.com/search/photos?query=${get1.value}&client_id=${api}`)
//     const data = await res.json()
//     photo.push(data.results)
//     console.log(data)
//     console.log(photo)
//     renderphoto()
// }

// const renderphoto =()=>{
//     photo[0].forEach(img => {
//         let img = document.createElement('img')
//         img.src = element.urls.small;
//         document.body.append(img)
//     });
// }


const get1 = document.getElementById('photo_name');
const api = 'TushV4DbSp3IWEiOMrlULn9nffv9-azaAU4G9d4SkzQ'

const get = async () => {
    const res = await fetch(`https://api.unsplash.com/search/photos?query=${get1.value}&client_id=${api}`);
    const data = await res.json();
    
    // Очищаем старые фото перед новым поиском (по желанию)
    // document.body.querySelectorAll('img').forEach(i => i.remove());

    renderphoto(data.results); // Передаем массив результатов напрямую
};

const renderphoto = (photos) => {
    photos.forEach(element => {
        let img = document.createElement('img');
        img.src = element.urls.small;
        img.style.margin = "10px"; // Немного красоты
        document.body.append(img);
    });
};

