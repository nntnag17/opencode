package cmd

import (
	"fmt"

	"github.com/opencode-ai/opencode/internal/calculator"
	"github.com/spf13/cobra"
)

var calculatorCmd = &cobra.Command{
	Use:   "calculator",
	Short: "Start a web-based calculator",
	Long:  "Start a local HTTP server serving a simple web-based calculator with basic arithmetic operations.",
	RunE: func(cmd *cobra.Command, args []string) error {
		port, _ := cmd.Flags().GetInt("port")
		addr := fmt.Sprintf("127.0.0.1:%d", port)
		fmt.Printf("Calculator running at http://%s\n", addr)
		return calculator.StartServer(addr)
	},
}

func init() {
	calculatorCmd.Flags().Int("port", 8080, "Port to run the calculator server on")
	rootCmd.AddCommand(calculatorCmd)
}
