// 1. 定义全局变量：随机数、猜的次数
let randomNum; // 要猜的随机数
let guessCount = 0; // 猜的次数

// 2. 获取页面元素
const numInput = document.getElementById('numInput');
const guessBtn = document.getElementById('guessBtn');
const resetBtn = document.getElementById('resetBtn');
const result = document.getElementById('result');
const count = document.getElementById('count');

// 3. 初始化游戏（页面加载时生成随机数）
function initGame() {
    // 生成1-100的随机整数
    randomNum = Math.floor(Math.random() * 100) + 1;
    // 重置次数和提示
    guessCount = 0;
    result.textContent = '';
    count.textContent = `猜的次数：${guessCount}`;
    // 清空输入框并聚焦
    numInput.value = '';
    numInput.focus();

    // 关键修复：重新开始时恢复输入框和按钮的可用状态！
    numInput.disabled = false; // 启用输入框
    guessBtn.disabled = false; // 启用提交按钮
    // 恢复按钮和输入框的样式（禁用时会变灰，这里还原）
    numInput.style.borderColor = '#bdc3c7';
    guessBtn.style.backgroundColor = '#3498db';
}

// 4. 猜数字的逻辑
function guessNumber() {
    // 获取玩家输入的数字（转成数字类型）
    const userNum = parseInt(numInput.value);

    // 校验输入：空值/非数字/超出范围
    if (isNaN(userNum) || userNum < 1 || userNum > 100) {
        result.textContent = '❌ 请输入1-100之间的有效数字！';
        result.style.color = '#e74c3c';
        numInput.focus();
        return;
    }

    // 次数+1并更新显示
    guessCount++;
    count.textContent = `猜的次数：${guessCount}`;

    // 判断大小/猜对
    if (userNum > randomNum) {
        result.textContent = '📈 猜大了！再小一点～';
        result.style.color = '#f39c12';
    } else if (userNum < randomNum) {
        result.textContent = '📉 猜小了！再大一点～';
        result.style.color = '#f39c12';
    } else {
        result.textContent = `🎉 恭喜猜对了！一共猜了${guessCount}次～`;
        result.style.color = '#27ae60';
        // 猜对后禁用输入框和提交按钮
        numInput.disabled = true;
        guessBtn.disabled = true;
    }

    // 清空输入框
    numInput.value = '';
    numInput.focus();
}

// 5. 绑定按钮事件
// 提交答案按钮
guessBtn.addEventListener('click', guessNumber);
// 回车提交
numInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') guessNumber();
});
// 重新开始按钮
resetBtn.addEventListener('click', initGame);

// 6. 页面加载时初始化游戏
window.onload = initGame;