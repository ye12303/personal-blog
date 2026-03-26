// ES6 数组迭代方法map
const orderList = [
    { name: '商品1', price: 100 },
    { name: '商品2', price: 200 },
    { name: '商品3', price: 300 }
    ]
    const newArr = orderList.map((item) => {
    return item.price * 0.8
    })
    const newArr2 = orderList.map(item =>item.price * 0.8)
    console.log(newArr)
    console.log(newArr2)

    const students = [
        { name: 'Tom', score: 80 },
        { name: 'Jerry', score: 90 },
        { name: 'Xm', score: 60 },
        ];
        students.forEach((student, index) => {
        console.log(`学生${index + 1}:姓名:${student.name},成绩：${student.score}`);
        });