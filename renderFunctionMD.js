const fs = require('fs');
const path = require('path');

const targetFolderPath = '../Deployment-of-UAV-BSs/matlab';
const saveToFolderPath = './';

const pageTitle = '函式列表';
const pageDescription = '`*` 結尾代表此註釋適用於該前綴的所有函式';

const isFile = file => fs.lstatSync(file.path).isFile();

const values = {
    ExactMinBoundCircle: { description: '解決最小圓問題(現成的程式碼)' },
    FitCircle2Points: { description: 'ExactMinBoundCircle 內使用的函式之一' },
    UE_generator: { description: '產生地面使用者座標' },
    checkOutputDir: { description: '檢查輸出資料夾是否存在' },
    'do*': { description: '可直接執行的主要函式' },
    'draw*': { description: '繪圖用的函式' },
    'emulator_*': { description: '模擬器專用呼叫的函式' },
    'export*': { description: '輸出用的函式' },
    findBoundaryUEsSet: { description: '找到凸包上地面使用者的座標' },
    getAreaByHeight: { description: '無人機高度轉成覆蓋半徑' },
    getAveragePathLoss: { description: '取得平均路徑損耗' },
    getBandwidths: { description: '取得頻寬' },
    getDataTransferRate: { description: '取得資料傳輸速率' },
    getHeightByArea: { description: '無人機覆蓋半徑轉成高度' },
    getIndexArrayOfUEsServedByUAVBS: { description: '取得被該無人機服務的地面使用者索引' },
    getIsUEsCovered: { description: '取得地面使用者是否被覆蓋' },
    getPossibility: { description: '取得機率' },
    getTotalDataTransferRatesOfUAVBSs: { description: '取得所有無人機的資料傳輸速率' },
    getUEsPositionOfUAVBSIncluded: { description: '取得該無人機涵蓋住的所有地面使用者座標' },
    includedPositionToIndex: { description: '座標轉成索引' },
    'loadEnvironment*': { description: '載入環境用的函式' },
    localCover: { description: '局部覆蓋演算法' },
    'ourAlgorithm*': { description: 'SPIRAL+ 演算法' },
    'ourLocalCover*': { description: 'SPIRAL+ 所使用的局部覆蓋演算法' },
    performance: { description: '計算效能' },
    randomAlgorithm: { description: '隨機演算法' },
    signalToInterferencePlusNoiseRatio: { description: '取得訊號干擾加雜訊比' },
    spiralMBSPlacementAlgorithm: { description: '逆時針演算法' },
    voronoiAlgorithm: { description: 'voronoi 演算法' },
}

function main() {
    var md = `# ${pageTitle}\n${pageDescription}\n\n`;
    md += '| 函式 | 註釋 |\n';
    md += '| ------ | ------ |\n';
    const startsWithValue = Object.keys(values).filter(v => v.endsWith('*'));
    const files = fs.readdirSync(targetFolderPath)
        .map(fileName => ({ path: path.join(targetFolderPath, fileName), fileName: fileName.replaceAll('.m', '') }))
        .filter(isFile)
        .filter(file => {
            var result = true;
            for (let i = 0; i < startsWithValue.length; i++) {
                if (file.fileName.startsWith(startsWithValue[i].replace('*', ''))) {
                    result = false;
                    break;
                }
            }
            return result;
        })
        .map(file => file.fileName);
    for (let i = 0; i < startsWithValue.length; i++) {
        files.push(startsWithValue[i]);
    }
    var filesArray = files;
    filesArray.sort();
    md += filesArray.map(v => `| ${v} | ${values[v] && values[v].description ? values[v].description : ''} |`).join('\n');
    try {
        fs.writeFileSync(`${saveToFolderPath}Function.md`, md);
    } catch (err) {
        console.error(err);
    }
}

main();