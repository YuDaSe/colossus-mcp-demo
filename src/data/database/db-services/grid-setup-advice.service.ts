import GridSetupAdvice from "../schemas/grid-setup-advice";

export interface TradeSetupAdvice {
  hightBoundaryPrice: number;
  lowBoundaryPrice: number;
  startTime: number;
  endTime: number;
  sentiment: string;
  numGrids: number;
}

export interface TradeSetupAdviceCorridor extends TradeSetupAdvice {
  open: boolean;
}

class GridSetupAdviceService {
  async fetchSetupAggregations(pair: string, days: number) {
    const sinceDate = new Date();
    sinceDate.setDate(sinceDate.getDate() - days);

    return GridSetupAdvice.find({ pair, createdAt: { $gte: sinceDate } }).sort({
      createdAt: 1,
    });
  }

  async fetchSetupByDateRange(pair: string, startDate: Date, endDate: Date) {
    return GridSetupAdvice.find({
      pair,
      createdAt: { $gte: startDate, $lte: endDate },
    }).sort({ createdAt: 1 });
  }
}

export default GridSetupAdviceService;
