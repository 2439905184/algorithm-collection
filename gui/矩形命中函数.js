// 用于检测鼠标的位置是否在矩形内
function hitTest(x, y) 
{
    if (x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height) 
    {
        return true;
    }
}