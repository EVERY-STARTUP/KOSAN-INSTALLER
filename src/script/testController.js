"use strict";
// import { TopSignalsService } from '../services/market/TopSignalsService'
Object.defineProperty(exports, "__esModule", { value: true });
const LivePricePredictionService_1 = require("../services/llm/LivePricePredictionService");
async function AiSignalsController() {
    //   const signals = await AiSignalService.generateSignals()
    //   console.log(signals)
    //   const result = await CoinAnalysisService.analyze('DOGEUSDT', 'SWING')
    //   console.log(result)
    const result = await LivePricePredictionService_1.LivePricePredictionService.predict('DOGEUSDT', 'SWING');
    console.log(result);
}
AiSignalsController();
