const fs = require('fs');
const path = require('path');

const targetFolderPath = '../Deployment-of-UAV-BSs/matlab';
const saveToFolderPath = './';

const pageTitle = '變數列表';
const pageDescription = '';

const isFile = file => fs.lstatSync(file.path).isFile();

const values = {
    Los: { type: '', description: '該無人機的 Los 機率' },
    NLoS: { type: '', description: '該無人機的 NLoS 機率' },
    Pprio: { type: '', description: '無人機涵蓋的 UE' },
    Psec: { type: '', description: '未被覆蓋的 UE' },
    SINR: { type: '[;...]', description: '每個 UE 的 SINR' },
    UAVBSColor: { type: 'string', description: '無人機的顏色' },
    UAVBSColor_illegal: { type: 'string', description: '不合法的無人機範圍顏色' },
    UAVBSsHeight: { type: 'double', description: '無人機的高度' },
    UAVBSsR: { type: '[;...]', description: '所有無人機的半徑' },
    UAVBSsSet: { type: '[,;...]', description: '所有無人機的位置' },
    UAVIndexArrayOfUECoveredBy: { type: '{[,...];...}', description: 'UE 被涵蓋住的所有 UAV 索引' },
    UAVandUEsDist: { type: '', description: 'UAV 及 UE 的空間直線距離' },
    UAVandUEsHorDist: { type: '', description: 'UAV 及 UE 的平面座標距離' },
    UEColor: { type: 'string', description: '地面使用者的顏色' },
    UEsPositionOfUAVBSIncluded: { type: '{[,;...];...}', description: '該 UAVBS 涵蓋住的所有 UE 座標 (包含連線與未連線)' },
    UEsPositionOfUAVServedBy: { type: '{[;...],[;...],...}', description: '所有無人機連線到的 UE' },
    UEsSetStartAngle: { type: 'double', description: '選轉的起始角度 (deg)' },
    a: { type: 'double', description: '暫存 config 內的環境變數 a' },
    angle: { type: 'double', description: '旋轉排序的起始角度 (deg)' },
    angles: { type: '', description: '所有UE對圖形中心的角度 (deg)' },
    anglesWithOffset: { type: '', description: '位移後的角度 (deg)' },
    arrayOfBandwidths: { type: '[;...]', description: 'UAV 服務一位 UE 的頻寬' },
    arrayOfSignalToInterference: { type: '[,;...]', description: '暫存 SINR 分子與分母的陣列' },
    averagePathLoss: { type: '{[;...];...}', description: '平均路徑損失' },
    b: { type: 'double', description: '暫存 config 內的環境變數 b' },
    backgroundColor: { type: 'string', description: '背景色' },
    boundaryColor: { type: 'string', description: '邊緣 UE 線的顏色' },
    boundaryUEsSet: { type: '[,;...]', description: '產生邊緣 UE 的集合' },
    center: { type: '[,]', description: '圖形中心' },
    centerUE: { type: '[,]', description: '覆蓋前的中心 (錨點 UE)' },
    commonRows: { type: '', description: '索引陣列' },
    config: { type: '', description: '環境及系統配置' },
    connectLineColor: { type: 'string', description: '連接線的顏色' },
    data: { type: '', description: '資料變數(通用)' },
    dataRate: { type: '', description: '資料' },
}

function getVariableName(content) {
    var variableName = new Set([]);
    var lines = content.split('\n')
    for (var i = 0; i < lines.length; i++) {
        let line = lines[i];
        let prefix = line.split('=');
        if (prefix.length != 2) continue;
        prefix = prefix[0].trim();
        if (prefix.startsWith('function') || prefix.startsWith('for') || prefix.startsWith('if') || prefix.startsWith('%')) continue;
        if (prefix.indexOf('[') != -1) {
            prefix.split(',').forEach(v => {
                let f = v.trim().replace('[', '').replace(']', '').split('(')[0].split('{')[0];
                if (f != '~') variableName.add(f);
            });
        } else {
            variableName.add(prefix.split('(')[0].split('{')[0]);
        }
    }
    return variableName;
}

function main() {
    var variable = {};
    var md = `# ${pageTitle}\n${pageDescription}\n\n`;
    // md += '| 變數 | 型別 | 註釋 | 使用函數 |\n';
    md += '| 變數 | 型別 | 註釋 |\n';
    // md += '| ------ | ------ | ------ | ------ |\n';
    md += '| ------ | ------ | ------ |\n';
    const files = fs.readdirSync(targetFolderPath)
        .map(fileName => ({ path: path.join(targetFolderPath, fileName), fileName: fileName }))
        .filter(isFile)
        .filter(file => file.fileName[0] <= 'z' && file.fileName[0] >= 'a');

    for (let i = 0; i < files.length; i++) {
        let file = files[i].path;
        try {
            const data = fs.readFileSync(file, 'utf8');
            var variableName = getVariableName(data);
            variableName.forEach(v => {
                if (variable[v] == undefined) variable[v] = [files[i].fileName];
                else variable[v].push(files[i].fileName);
            })
        } catch (err) {
            console.error(err);
        }
    }
    var variableArray = Object.keys(variable);
    variableArray.sort();
    // md += variableArray.map(v => `| ${v} | ${values[v] ? values[v].type : ''} | ${values[v] ? values[v].description : ''} | ${variable[v].map(f => f.replace('.m', '')).join(',')} |`).join('\n');
    md += variableArray.map(v => `| ${v} | ${values[v] ? values[v].type : ''} | ${values[v] ? values[v].description : ''}  |`).join('\n');
    try {
        fs.writeFileSync(`${saveToFolderPath}Variable.md`, md);
    } catch (err) {
        console.error(err);
    }
}

main();