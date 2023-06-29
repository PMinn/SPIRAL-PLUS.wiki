# variable

| 變數                              | 型別       | 註釋                            |
| --------------------------------- | ---------- | ------------------------------- |
| config                            | dictionary | 配置的參數                      |
| indexArrayOfUEsServedByUAVBS      | [i*1]      |                                 |
| minDataTransferRateOfUEAcceptable | number     | 使用者可接受的最低速率          |
| maxDataTransferRateOfUAVBS        | number     | 無人機回程速率上限              |
| rangeOfPosition                   | number     | UE座標的範圍(0~rangeOfPosition) |
| r_UAVBS                           | number     | UAVBS涵蓋的範圍                 |
| UEsPositionOfUAVBSIncluded        | {[n*2]1*j} | UAV涵蓋住的所有UE座標           |
| ue_size                           | number     | 生成UE的數量                    |
