//Constants

const CONSTANTS = {
    REFERENCESIZE: 1920*1080 //1080p optimized
}



// Window Management


function resizeWindow() {
    let windowHeight = window.innerHeight;
    let windowWidth = window.innerWidth;

    let ZoomLevel = 1;
    ZoomLevel = Math.sqrt((windowHeight * windowWidth) / CONSTANTS.REFERENCESIZE);

    console.log("hello!")
    document.body.style.zoom = ZoomLevel;
}

setInterval(resizeWindow, 500);

resizeWindow();


// demoData

let demoData = {
    name: ["Adrian",
            "Boris",
            "Cherry",
            "Dennis",
            "Edith",
            "Frank",
            "George",
            "Honey",
            "Irene",
            "Jeremy",
            "Kat",
            "Lenon",
            "Mary",
            "Nathan",
            "Oscar",
            "Poppy",
            "Quinten",
            "Rey",
            "Shanvanth",
            "Timmy",
            "Ulysess",
            "Victoria",
            "Willbur",
            "Xavier",
            "Yvonne",
            "Zachary"],
    income: [91922,
            104658,
            49782,
            8540,
            39138,
            60587,
            136514,
            114973,
            101922,
            63671,
            43866,
            31158,
            12011,
            71330,
            14737,
            67670,
            85462,
            19226,
            144818,
            62395,
            13091,
            2692,
            95021,
            111978,
            41511,
            63935],
    department: ["Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Customer Support",
                "Accounting",
                "Customer Support",
                "Customer Support",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Management",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Management",
                "Customer Support",
                "Accounting",
                "Customer Support",
                "Accounting",
                "Customer Support"],
    approvalOfCongress: [4,
                        3,
                        3,
                        7,
                        4,
                        8,
                        3,
                        7,
                        2,
                        10,
                        10,
                        4,
                        10,
                        8,
                        6,
                        7,
                        7,
                        5,
                        9,
                        4,
                        9,
                        2,
                        1,
                        5,
                        6,
                        6],
}

// Engine

function renderGraph(data1, data2="null",type) {

    switch (type) {
        case "bar":
            barGraph(data1, data2);
            break;
    }

}

function barGraph(data1, data2) {
    
}