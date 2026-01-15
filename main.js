document.addEventListener("DOMContentLoaded", () => {
    questionD()
    console.log({
        'questionA': questionA(),
        'questionB': questionB(),
        'questionC': questionC(),
    });
})

const dataUser = [
    { name: "Alex", tel: "0991112222", code: "xsf0001" },
    { name: "Jane", tel: "0812221234", code: "xsf0002" },
    { name: "Alex", tel: "0832214433", code: "xsf0001" },
    { name: "Alex", tel: "0991113122", code: "xsf0003" },
    { name: "Alex", tel: "0832214444", code: "xsf0001" },
]

const dataUserB = {
    customer: "Xsurface",
    contact: [
        { name: "Max" },
        { name: "Mike" },
        { name: "Adam" }
    ],
    address: "Sukhumvit 62",
}

const dataUserC = [
    { name: "A", age: "30" },
    { name: "B", age: "9" },
    { name: "C", age: "20" },
    { name: "D", age: "18" },
    { name: "E", age: "11" },
    { name: "F", age: "60" },
    { name: "G", age: "27" },
    { name: "H", age: "90" },
    { name: "I", age: "21" },
    { name: "J", age: "12" }
]

const questionA = () => {
    const checkCode = {}
    const result = [];
    dataUser.forEach((item) => {
        if (!checkCode[item.code]) {
            const newItem = { ...item }
            checkCode[item.code] = newItem;
            result.push(newItem)
        } else {
            if (!Array.isArray(checkCode[item.code].tel)) {
                checkCode[item.code].tel = [checkCode[item.code].tel]
            }
            checkCode[item.code].tel.push(item.tel)
        }
    })
    return result
}

const questionB = () => {
    const result = []
    dataUserB.contact.forEach((item) => {
        result.push({
            name: item.name,
            customer: dataUserB.customer,
            address: dataUserB.address
        })
    })
    return result
}

const questionC = () => {
    const select = ["B", "J", "D", "I", "G", "A"]
    return dataUserC
        .filter((item) => select.includes(item.name))
        .sort((a, b) => a.age - b.age)
        .map((item) => item.name)
}

const questionD = () => {
    const Data = questionC()
    let QtionC = document.querySelector(".questionC")
    let htmlResult = "<ul>"
    Data.forEach((name) => {
        htmlResult += `
        <li>
            <div>
                <span>This is <u>${name},</u></span>
                <span class="correct">It correctly outputs from question C.</span>
            </div>
        </li>
        `
    })
    htmlResult += "</ul>"
    QtionC.innerHTML = htmlResult
}