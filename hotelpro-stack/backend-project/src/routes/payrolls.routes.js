import Payroll from "../models/Payroll.js";
import { crudRouter } from "../utils/crud.js";
export default crudRouter(Payroll, {
  beforeSave: (p) => {
    p.totalSalary = Number(p.basicSalary || 0) + Number(p.allowance || 0) - Number(p.deduction || 0);
  },
});
