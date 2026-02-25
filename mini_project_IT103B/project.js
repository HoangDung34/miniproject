let names = ["Laptop", "iphone", "xiaomi", "rinote", "USB"];
let prices = [1200, 150, 300, 800, 90];
let stocks = [10, 0, 8, 30, 20];

function productPremium() {
    let product = names.filter((name, index) => {
        return prices[index] > 500;
    });
    if (product.length === 0) {
        alert("Không có sản phẩm cao cấp.");
    } else {
        alert("Sản phẩm cao cấp:" + product.join(", "));
    }
}

function data() {
    let dataStock = stocks.some(stock => {
        return stock === 0
    });
    let dataAll = prices.every(price => {
        return price > 100
    });

    alert(`
        Có sản phẩm hết hàng? ${dataStock ? "Có" : "Không"}
        Tất cả sản phẩm giá > 100? ${dataAll ? "Đúng" : "Sai"}
    `);
}

function analyzeData() {
    let totalData = prices.reduce((acc, cur, index) => {
        return acc + +cur * stocks[index];
    }, 0);

    alert(`Tổng giá trị tài sản hiện có trong kho: ${totalData} USD`);
}

function reducePrice() {
    prices = prices.map(price => {
        return price * 0.9;
    });
    alert("Đã cập nhật giá cho toàn bộ sản phẩm!");
}

function searchName() {
    let check = prompt("Nhập từ khóa tìm kiếm:").toLowerCase();
    let found = false;
    let results ="";

    for (let i = 0; i < names.length; i++) {
        if (names[i].toLowerCase().includes(check)) {
            results += names[i] + " - Giá: " + prices[i] + " - SL: " + stocks[i] + "\n";
            found = true;
        }
    }

    if (found) {
        alert(`Kết quả tìm kiếm:${results}`);
    } else {
        alert("Không tìm thấy sản phẩm phù hợp.");
    }
}

function reportStock(){
    let status = stocks.map(stock => {
        return stock > 0 ? "Còn hàng" : "Hết hàng"
    });

    let report = "BÁO CÁO TỒN KHO:\n";
    names.forEach((name, index) => {
        report += `${name} - ${status[index]}\n`;
    });
    alert(report); 
}

let choice;

while (choice !== 7) {
    choice = +prompt(`
========= INVENTORY MANAGEMENT =========
1. Lọc sản phẩm cao cấp (>500)
2. Kiểm định trạng thái dữ liệu
3. Phân tích giá trị vốn hóa
4. Giảm giá 10% toàn bộ sản phẩm
5. Tìm sản phẩm theo từ khóa
6. Báo cáo tình trạng tồn kho
7. Thoát
Chọn chức năng (1-7):
`);

    switch (choice) {
        case 1:
            productPremium();
            break;
        case 2:
            data();
            break;
        case 3:
            analyzeData();
            break;
        case 4:
            reducePrice();
            break;
        case 5:
            searchName();
            break;
        case 6:
            reportStock();
            break;
        case 7:
            alert("Ứng dụng đã đóng.");
            break;
        default:
            alert("Lựa chọn không hợp lệ! Vui lòng chọn từ 1-7.");
    }
}