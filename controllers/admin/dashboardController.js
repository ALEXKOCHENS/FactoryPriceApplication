const knex = require("../../src/config/database");

class DashboardController {
  formatCurrency(value) {
    if (value >= 1000000) return `UGX ${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `UGX ${(value / 1000).toFixed(1)}K`;
    return `UGX ${value.toLocaleString("en-UG")}`;
  }

  formatCount(value) {
    if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
    return value.toString();
  }

  calculatePercentChange(current, previous) {
    if (previous === 0 && current === 0)
      return { percent: 0, direction: "neutral", label: "No change" };
    if (previous === 0 && current > 0)
      return { percent: null, direction: "up", label: "New" };
    if (previous > 0 && current === 0)
      return { percent: -100, direction: "down", label: "Down by 100%" };

    const percent = ((current - previous) / previous) * 100;
    const direction = percent > 0 ? "up" : percent < 0 ? "down" : "neutral";
    const label =
      percent === 0
        ? "No change"
        : `${direction === "up" ? "Up" : "Down"} by ${Math.abs(percent).toFixed(
            1
          )}%`;

    return { percent: percent.toFixed(1), direction, label };
  }

  async getBaselines() {
    try {
      const result = await knex("dashboard_baselines").select(
        "metric_name",
        "baseline_value"
      );
      return result.reduce((acc, row) => {
        acc[row.metric_name] = parseFloat(row.baseline_value) || 0;
        return acc;
      }, {});
    } catch (error) {
      return {};
    }
  }

  async getDashboardStats(req, res) {
    try {
      const { period = "today" } = req.query;

      const baselines = await this.getBaselines();

      const [currentStats, previousStats] = await Promise.all([
        this.getCurrentStats(period),
        this.getPreviousStats(period),
      ]);

      const metrics = {
        totalRevenue: this.buildMetric(
          "totalRevenue",
          currentStats.totalRevenue,
          previousStats.totalRevenue,
          baselines.totalRevenue || 0,
          true
        ),
        totalOrders: this.buildMetric(
          "totalOrders",
          currentStats.totalOrders,
          previousStats.totalOrders,
          baselines.totalOrders || 0
        ),
        newCustomers: this.buildMetric(
          "newCustomers",
          currentStats.newCustomers,
          previousStats.newCustomers,
          baselines.newCustomers || 0
        ),
        productsSold: this.buildMetric(
          "productsSold",
          currentStats.productsSold,
          previousStats.productsSold,
          baselines.productsSold || 0
        ),
        totalSellers: this.buildMetric(
          "totalSellers",
          currentStats.totalSellers,
          previousStats.totalSellers,
          baselines.totalSellers || 0
        ),
      };

      res.json({
        success: true,
        data: metrics,
        lastUpdated: new Date().toISOString(),
        period: period,
      });
    } catch (error) {
      console.error("Dashboard stats error:", error);
      res.status(500).json({
        success: false,
        error: "Failed to fetch dashboard statistics",
      });
    }
  }

  buildMetric(name, current, previous, baseline, isCurrency = false) {
    const adjustedCurrent = Math.max(0, current - baseline);
    const adjustedPrevious = Math.max(0, previous - baseline);
    const change = this.calculatePercentChange(
      adjustedCurrent,
      adjustedPrevious
    );

    return {
      metric: name,
      value: adjustedCurrent,
      displayValue: isCurrency
        ? this.formatCurrency(adjustedCurrent)
        : this.formatCount(adjustedCurrent),
      fullValue: adjustedCurrent.toLocaleString("en-UG"),
      percentChange: change.percent,
      changeDirection: change.direction,
      changeLabel: change.label,
      tooltip: `Full value: ${adjustedCurrent.toLocaleString("en-UG")}${
        change.percent ? ` | Change: ${change.label}` : ""
      }`,
    };
  }

  async getCurrentStats(period) {
    try {
      // Get total verified users (customers)
      const totalVerifiedUsers = await knex("users")
        .count("* as count")
        .where("email_verified", true)
        .andWhere("status", "active")
        .first();

      // Get total users (for comparison)
      const totalUsers = await knex("users").count("* as count").first();

      return {
        totalRevenue: 0, // Will be implemented when orders are added
        totalOrders: 0, // Will be implemented when orders are added
        newCustomers: parseInt(totalVerifiedUsers?.count || 0),
        productsSold: 0, // Will be implemented when products are added
        totalSellers: 0, // Will be implemented when sellers are added
        totalUsers: parseInt(totalUsers?.count || 0),
      };
    } catch (error) {
      console.error("Error getting current stats:", error);
      return {
        totalRevenue: 0,
        totalOrders: 0,
        newCustomers: 0,
        productsSold: 0,
        totalSellers: 0,
        totalUsers: 0,
      };
    }
  }

  async getPreviousStats(period) {
    try {
      // For now, return zeros as we don't have historical data tracking yet
      // This can be improved later with proper historical data storage
      return {
        totalRevenue: 0,
        totalOrders: 0,
        newCustomers: 0,
        productsSold: 0,
        totalSellers: 0,
        totalUsers: 0,
      };
    } catch (error) {
      console.error("Error getting previous stats:", error);
      return {
        totalRevenue: 0,
        totalOrders: 0,
        newCustomers: 0,
        productsSold: 0,
        totalSellers: 0,
        totalUsers: 0,
      };
    }
  }

  getTimeCondition(period) {
    const timeValue = this.getTimeValue(period);
    return function () {
      this.where("created_at", ">=", knex.raw(timeValue));
    };
  }

  getTimeValue(period) {
    switch (period) {
      case "today":
        return "CURRENT_DATE";
      case "week":
        return "CURRENT_DATE - INTERVAL '7 days'";
      case "month":
        return "CURRENT_DATE - INTERVAL '30 days'";
      default:
        return "CURRENT_DATE";
    }
  }

  getPreviousTimeRange(period) {
    switch (period) {
      case "today":
        return [
          knex.raw("CURRENT_DATE - INTERVAL '1 day'"),
          knex.raw("CURRENT_DATE"),
        ];
      case "week":
        return [
          knex.raw("CURRENT_DATE - INTERVAL '14 days'"),
          knex.raw("CURRENT_DATE - INTERVAL '7 days'"),
        ];
      case "month":
        return [
          knex.raw("CURRENT_DATE - INTERVAL '60 days'"),
          knex.raw("CURRENT_DATE - INTERVAL '30 days'"),
        ];
      default:
        return [
          knex.raw("CURRENT_DATE - INTERVAL '1 day'"),
          knex.raw("CURRENT_DATE"),
        ];
    }
  }

  async resetMetric(req, res) {
    try {
      const { metric, reason } = req.body;
      const adminId = req.admin.id;

      if (!metric || !reason) {
        return res
          .status(400)
          .json({ success: false, error: "Metric and reason required" });
      }

      const currentValue = await this.getCurrentMetricValue(metric);

      await knex("dashboard_baselines")
        .insert({
          metric_name: metric,
          baseline_value: currentValue,
          reset_by: adminId,
          reset_reason: reason,
        })
        .onConflict("metric_name")
        .merge({
          baseline_value: currentValue,
          reset_by: adminId,
          reset_reason: reason,
          reset_at: knex.fn.now(),
        });

      res.json({
        success: true,
        message: `${metric} reset to zero`,
        resetValue: currentValue,
      });
    } catch (error) {
      console.error("Reset metric error:", error);
      res.status(500).json({ success: false, error: "Failed to reset metric" });
    }
  }

  async getCurrentMetricValue(metric) {
    let result;
    switch (metric) {
      case "totalRevenue":
        result = await knex("orders")
          .sum("total_amount as value")
          .whereIn("status", ["completed", "paid"])
          .first();
        break;
      case "totalOrders":
        result = await knex("orders").count("* as value").first();
        break;
      case "newCustomers":
        result = await knex("users")
          .count("* as value")
          .where("email_verified", true)
          .andWhere("status", "active")
          .first();
        break;
      case "productsSold":
        result = await knex("order_items")
          .sum("quantity as value")
          .join("orders as o", "order_items.order_id", "o.id")
          .whereIn("o.status", ["completed", "paid"])
          .first();
        break;
      case "totalSellers":
        result = await knex("users")
          .count("* as value")
          .where("role", "seller")
          .first();
        break;
      default:
        return 0;
    }
    return parseFloat(result?.value) || 0;
  }

  async getSalesChartData(req, res) {
    try {
      const { period = "days" } = req.query;
      let result;

      switch (period) {
        case "days":
          result = await knex.raw(`
                        SELECT 
                            TO_CHAR(date_trunc('day', created_at), 'Dy') as label,
                            COALESCE(SUM(total_amount), 0) as value
                        FROM orders 
                        WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
                        AND status IN ('completed', 'paid')
                        GROUP BY date_trunc('day', created_at)
                        ORDER BY date_trunc('day', created_at)
                    `);
          break;
        case "week":
          result = await knex.raw(`
                        SELECT 
                            'Week ' || EXTRACT(week FROM created_at) as label,
                            COALESCE(SUM(total_amount), 0) as value
                        FROM orders 
                        WHERE created_at >= CURRENT_DATE - INTERVAL '4 weeks'
                        AND status IN ('completed', 'paid')
                        GROUP BY EXTRACT(week FROM created_at)
                        ORDER BY EXTRACT(week FROM created_at)
                    `);
          break;
        case "month":
          result = await knex.raw(`
                        SELECT 
                            TO_CHAR(date_trunc('month', created_at), 'Mon') as label,
                            COALESCE(SUM(total_amount), 0) as value
                        FROM orders 
                        WHERE created_at >= CURRENT_DATE - INTERVAL '10 months'
                        AND status IN ('completed', 'paid')
                        GROUP BY date_trunc('month', created_at)
                        ORDER BY date_trunc('month', created_at)
                    `);
          break;
        default:
          result = await knex.raw(`
                        SELECT 
                            TO_CHAR(date_trunc('day', created_at), 'Dy') as label,
                            COALESCE(SUM(total_amount), 0) as value
                        FROM orders 
                        WHERE created_at >= CURRENT_DATE - INTERVAL '7 days'
                        AND status IN ('completed', 'paid')
                        GROUP BY date_trunc('day', created_at)
                        ORDER BY date_trunc('day', created_at)
                    `);
      }

      const chartData = {
        labels: result.rows.map((row) => row.label),
        data: result.rows.map((row) => parseFloat(row.value)),
      };

      res.json({ success: true, data: chartData });
    } catch (error) {
      console.error("Sales chart data error:", error);
      res
        .status(500)
        .json({ success: false, error: "Failed to fetch sales chart data" });
    }
  }

  async getRecentActivity(req, res) {
    try {
      // Get recent user registrations and verifications
      const recentUsers = await knex("users")
        .select("name", "email_verified", "status", "created_at", "updated_at")
        .orderBy("created_at", "desc")
        .limit(10);

      const activities = recentUsers.map((user) => {
        const isNewRegistration =
          user.created_at.getTime() === user.updated_at.getTime();
        const isRecentVerification = user.email_verified && !isNewRegistration;

        if (isNewRegistration) {
          return {
            message: `New user ${user.name} registered`,
            time: user.created_at,
            iconType: "success",
            type: "user_registration",
          };
        } else if (isRecentVerification) {
          return {
            message: `User ${user.name} verified their email`,
            time: user.updated_at,
            iconType: "info",
            type: "email_verification",
          };
        } else {
          return {
            message: `User ${user.name} account updated`,
            time: user.updated_at,
            iconType: "info",
            type: "user_update",
          };
        }
      });

      res.json({ success: true, data: activities });
    } catch (error) {
      console.error("Recent activity error:", error);
      res.json({ success: true, data: [] });
    }
  }

  async getTopProducts(req, res) {
    try {
      res.json({ success: true, data: [] });
    } catch (error) {
      console.error("Top products error:", error);
      res.json({ success: true, data: [] });
    }
  }
}

module.exports = new DashboardController();
