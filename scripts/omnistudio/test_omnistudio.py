import math
import unittest
import xml.etree.ElementTree as ET
from grid_omnistudio import (
    parse_ast, eval_ast, MathParseError, analyze_matrix_2x2, triangle_metrics,
    solve_simply_supported_beam, compile_svg, SceneSpec,
)

class RegressionTests(unittest.TestCase):
    def test_expression_precedence_and_domains(self):
        self.assertEqual(eval_ast(parse_ast("-2^2 + 3(x+1) "), {"x": 2}), 5)
        self.assertAlmostEqual(eval_ast(parse_ast("sin(pi/2)")), 1)
        for expr in ("sqrt(-1)", "log(0)", "1/0", "sin(1,2)"):
            with self.assertRaises((ValueError, OverflowError)):
                eval_ast(parse_ast(expr))
        with self.assertRaises(MathParseError):
            parse_ast("__import__('os')")

    def test_geometry_and_eigenvectors(self):
        with self.assertRaises(ValueError):
            triangle_metrics({"A": (0,0), "B": (1,1), "C": (2,2)})
        tri = triangle_metrics({"A": (0,0), "B": (3,0), "C": (0,4)})
        self.assertEqual(tri["area"], 6)
        self.assertEqual(tri["perimeter"], 12)
        eig = analyze_matrix_2x2([[2,0],[0,2]])["eigen"]
        self.assertNotEqual(eig[0]["vector"], eig[1]["vector"])
        self.assertEqual(len(analyze_matrix_2x2([[1,1],[0,1]])["eigen"]), 1)

    def test_beam_point_load_and_counterclockwise_couple(self):
        result = solve_simply_supported_beam(10, [{"x": 3, "fy": 20, "moment": 10}])
        self.assertEqual(result["reactions"], {"R_A": 15, "R_B": 5})
        self.assertEqual(result["max_abs_moment"], 45)
        with self.assertRaises(ValueError):
            solve_simply_supported_beam(0, [])
        with self.assertRaises(ValueError):
            solve_simply_supported_beam(5, [{"x": 6, "fy": 1}])

    def test_svg_is_valid_and_handles_domain_gaps(self):
        svg, meta = compile_svg(SceneSpec(expr="1/x", theme="print-sheet"))
        root = ET.fromstring(svg)
        self.assertTrue(root.tag.endswith("svg"))
        self.assertNotIn('="nan"', svg)
        self.assertTrue(math.isfinite(meta["derivative_at_1_2"]))

if __name__ == "__main__":
    unittest.main()
