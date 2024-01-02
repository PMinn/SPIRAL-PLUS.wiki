| 變數 | 型別 | 註釋 | 使用函數 |
| ------ | ------ | ------ | ------ |
| Los |  | 該無人機的 Los 機率 | getAveragePathLoss |
| NLoS |  | 該無人機的 NLoS 機率 | getAveragePathLoss |
| Pprio |  | 無人機涵蓋的 UE | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| Psec |  | 未被覆蓋的 UE | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| SINR | [;...] | 每個 UE 的 SINR | performance,signalToInterferencePlusNoiseRatio |
| UAVBSColor | string | 無人機的顏色 | doOurAlgorithm_withDrawStep,exportImage,ourLocalCover_withDrawStep |
| UAVBSColor_illegal | string | 不合法的無人機範圍顏色 | ourLocalCover_withDrawStep |
| UAVBSsHeight | double | 無人機的高度 | getAveragePathLoss,getPossibility |
| UAVBSsR | [;...] | 所有無人機的半徑 | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm,voronoiAlgorithm |
| UAVBSsSet | [,;...] | 所有無人機的位置 | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm,spiralMBSPlacementAlgorithm,voronoiAlgorithm |
| UAVIndexArrayOfUECoveredBy | {[,...];...} | UE 被涵蓋住的所有 UAV 索引 | getIndexArrayOfUEsServedByUAVBS |
| UAVandUEsDist |  | UAV 及 UE 的空間直線距離 | getAveragePathLoss |
| UAVandUEsHorDist |  | UAV 及 UE 的平面座標距離 | getAveragePathLoss,getPossibility |
| UEColor | string | 地面使用者的顏色 | doOurAlgorithm_withDrawStep,exportImage |
| UEsPositionOfUAVBSIncluded | {[,;...];...} | 該 UAVBS 涵蓋住的所有 UE 座標 (包含連線與未連線) | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,getUEsPositionOfUAVBSIncluded,spiralMBSPlacementAlgorithm |
| UEsPositionOfUAVServedBy | {[;...],[;...],...} | 所有無人機連線到的 UE | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doVoronoi,emulator_ourAlgorithm,emulator_random,emulator_voronoi,ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm,voronoiAlgorithm |
| UEsSetStartAngle | double | 選轉的起始角度 (deg) | findBoundaryUEsSet |
| a | double | 暫存 config 內的環境變數 a | getAreaByHeight,getHeightByArea |
| angle | double | 旋轉排序的起始角度 (deg) | ourAlgorithm,ourAlgorithm_withDrawStep,spiralMBSPlacementAlgorithm |
| angles |  | 所有UE對圖形中心的角度 (deg) | findBoundaryUEsSet |
| anglesWithOffset |  | 位移後的角度 (deg) | findBoundaryUEsSet |
| arrayOfBandwidths | [;...] | UAV 服務一位 UE 的頻寬 | getBandwidths,performance |
| arrayOfSignalToInterference | [,;...] | 暫存 SINR 分子與分母的陣列 | signalToInterferencePlusNoiseRatio |
| averagePathLoss | {[;...];...} | 平均路徑損失 | getAveragePathLoss,performance |
| b | double | 暫存 config 內的環境變數 b | getAreaByHeight,getHeightByArea |
| backgroundColor | string | 背景色 | doOurAlgorithm_withDrawStep,exportImage |
| boundaryColor | string | 邊緣 UE 線的顏色 | exportImage,ourAlgorithm_withDrawStep |
| boundaryUEsSet | [,;...] | 產生邊緣 UE 的集合 | findBoundaryUEsSet,voronoiAlgorithm |
| center | [,] | 圖形中心 | findBoundaryUEsSet |
| centerUE | [,] | 覆蓋前的中心 (錨點 UE) | ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm,spiralMBSPlacementAlgorithm |
| commonRows |  | 索引陣列 | getIsUEsCovered,ourAlgorithm,ourAlgorithm_withDrawStep,ourLocalCover,ourLocalCover_withDrawStep |
| config |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,loadEnvironment,loadEnvironment_withDrawStep |
| connectLineColor |  |  | exportImage |
| data |  |  | drawChartCmin,drawChartN,drawChartOverlay,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,exportJSON |
| dataRate |  |  | doCompareCmin,doCompareN,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| dataTransferRates |  |  | doBoth,doOurAlgorithm,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,getDataTransferRate,performance |
| df |  |  | getAreaByHeight,getHeightByArea |
| disp |  |  | doBoth,doOurAlgorithm,doSpiralMBSPlacementAlgorithm |
| distances |  |  | getIndexArrayOfUEsServedByUAVBS,localCover,ourLocalCover,ourLocalCover_withDrawStep,randomAlgorithm,voronoiAlgorithm |
| distancesBetweenUEsAndU |  |  | ourLocalCover,ourLocalCover_withDrawStep |
| energyEfficiency |  |  | doCompareCmin,doCompareN,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| etaLoS |  |  | getAreaByHeight,getHeightByArea |
| etaNLoS |  |  | getAreaByHeight,getHeightByArea |
| f |  |  | getAreaByHeight,getHeightByArea |
| fairness |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,performance |
| fairnessData |  |  | doCompareCmin,doCompareN,doCompareOverlay,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| firstLocalCoverPprio |  |  | spiralMBSPlacementAlgorithm |
| firstLocalCoverU |  |  | spiralMBSPlacementAlgorithm |
| height |  |  | getHeightByArea |
| index |  |  | findBoundaryUEsSet,getIndexArrayOfUEsServedByUAVBS,randomAlgorithm |
| indexArrayOfUEsServedByUAVBS |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,getIndexArrayOfUEsServedByUAVBS,includedPositionToIndex |
| indexOfAngleIsNegative |  |  | findBoundaryUEsSet |
| indexOfSatisfied |  |  | performance |
| indexOfShortestDistances |  |  | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| indexOfUAVBS |  |  | performance |
| index_of_UE_in_locationOfUEs |  |  | signalToInterferencePlusNoiseRatio |
| indexes |  |  | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| isUEsCovered |  |  | getIsUEsCovered,ourAlgorithm,ourAlgorithm_withDrawStep |
| json |  |  | exportJSON |
| k |  |  | doKmeans |
| k1 |  |  | doCompareCmin,doCompareN,emulator_spiralMBSPlacementAlgorithm |
| k2 |  |  | doCompareCmin,doCompareN,emulator_ourAlgorithm |
| keys |  |  | emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,exportJSON |
| locationOfUEs |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| map |  |  | emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| maxDataTransferRateOfUAVBS |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,loadEnvironment,loadEnvironment_withDrawStep |
| maxNumOfUE |  |  | ourAlgorithm,ourAlgorithm_withDrawStep |
| maxPosition |  |  | doOurAlgorithm_withDrawStep,exportImage |
| maxR |  |  | doOurAlgorithm_withDrawStep,exportImage,loadEnvironment,loadEnvironment_withDrawStep |
| maxlim |  |  | drawChartCmin,drawChartN |
| minDataTransferRateOfUEAcceptable |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,loadEnvironment,loadEnvironment_withDrawStep |
| minPosition |  |  | doOurAlgorithm_withDrawStep,exportImage |
| minR |  |  | loadEnvironment,loadEnvironment_withDrawStep |
| newCoveredUEsNumber |  |  | voronoiAlgorithm |
| newDataTransferRate |  |  | performance |
| newPositionOfUAVBS |  |  | ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm |
| newPprio |  |  | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| newR |  |  | ourLocalCover,ourLocalCover_withDrawStep |
| newServeUEs |  |  | voronoiAlgorithm |
| newU |  |  | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| newUAVBSLocation |  |  | voronoiAlgorithm |
| newUEsSet |  |  | ourAlgorithm,ourAlgorithm_withDrawStep |
| numOfUAVBSs |  |  | getTotalDataTransferRatesOfUAVBSs |
| numOfUE |  |  | performance |
| numOfUEsConnected |  |  | performance |
| numberOfUAVBS |  |  | doCompareCmin,doCompareN,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| offset |  |  | randomAlgorithm |
| outputDir |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,drawChartCmin,drawChartN,drawChartOverlay,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| outputFile |  |  | drawChartCmin,drawChartN,drawChartOverlay |
| overflowIndex |  |  | performance |
| possibility |  |  | getPossibility,performance |
| r |  |  | doCompareCmin,doCompareN,doKmeans,emulator_kmeans,getHeightByArea,localCover,ourAlgorithm,ourAlgorithm_withDrawStep,ourLocalCover,ourLocalCover_withDrawStep,randomAlgorithm |
| r_UAVBS |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,loadEnvironment,loadEnvironment_withDrawStep |
| randomIndex |  |  | voronoiAlgorithm |
| rangeOfPosition |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,loadEnvironment,loadEnvironment_withDrawStep |
| satisfiedRate |  |  | doBoth,doCompareCmin,doCompareN,doCompareOverlay,doKmeans,doOurAlgorithm,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,performance |
| satisfiedRateData |  |  | doCompareCmin,doCompareN,doCompareOverlay,emulator_init,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| secondLocalCoverPprio |  |  | spiralMBSPlacementAlgorithm |
| secondLocalCoverU |  |  | spiralMBSPlacementAlgorithm |
| signal |  |  | signalToInterferencePlusNoiseRatio |
| tArea |  |  | getHeightByArea |
| tHeight |  |  | getAreaByHeight |
| tempDataRate |  |  | doCompareCmin,doCompareN,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi |
| tempNumberOfUAVBS |  |  | doCompareCmin,doCompareN,emulator_random,emulator_voronoi |
| tempR |  |  | getAreaByHeight |
| textColor |  |  | doOurAlgorithm_withDrawStep,exportImage |
| theta |  |  | getAreaByHeight,getHeightByArea |
| tolerance |  |  | getAreaByHeight,getHeightByArea |
| totalDataTransferRatesOfUAVBSs |  |  | doBoth,doCompareCmin,doCompareN,doOurAlgorithm,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,getTotalDataTransferRatesOfUAVBSs,performance |
| u |  |  | localCover,ourLocalCover,ourLocalCover_withDrawStep |
| ue_size |  |  | doBoth,doCompareCmin,doCompareOverlay,doKmeans,doOurAlgorithm,doOurAlgorithm_withDrawStep,doRandomAlgorithm,doSpiralMBSPlacementAlgorithm,doVoronoi,loadEnvironment,loadEnvironment_withDrawStep |
| uncoveredBoundaryUEsSet |  |  | ourAlgorithm,ourAlgorithm_withDrawStep,spiralMBSPlacementAlgorithm |
| uncoveredInnerUEsSet |  |  | spiralMBSPlacementAlgorithm |
| uncoveredUEsSet |  |  | ourAlgorithm,ourAlgorithm_withDrawStep,randomAlgorithm,spiralMBSPlacementAlgorithm,voronoiAlgorithm |
| values |  |  | emulator_kmeans,emulator_ourAlgorithm,emulator_random,emulator_spiralMBSPlacementAlgorithm,emulator_voronoi,exportJSON |
| vectorInCenter |  |  | findBoundaryUEsSet |
| vx |  |  | voronoiAlgorithm |
| vy |  |  | voronoiAlgorithm |
| x |  |  | doOurAlgorithm_withDrawStep,drawChartCmin,drawChartN,drawChartOverlay,exportImage,ourLocalCover_withDrawStep |
| xArrayFromLocationOfUEs |  |  | doOurAlgorithm_withDrawStep,exportImage |
| xlabelText |  |  | drawChartCmin,drawChartN,drawChartOverlay |
| y |  |  | doOurAlgorithm_withDrawStep,exportImage,ourLocalCover_withDrawStep |
| yArrayFromLocationOfUEs |  |  | doOurAlgorithm_withDrawStep,exportImage |
| ylabelText |  |  | drawChartCmin,drawChartN,drawChartOverlay |