import unittest
from draft import confirmation


class DraftTest(unittest.TestCase):
    def test_portable_message(self):
        draft = confirmation("상담")
        self.assertEqual(draft["format"], "messagio.email.v1")
        self.assertEqual(set(draft), {"format", "subject", "document"})
        blocks = draft["document"]["sections"][0]["blocks"]
        self.assertIn("상담", blocks[0]["content"][0]["text"])
        self.assertTrue(blocks[-1]["platform_footer"])

    def test_bad_title(self):
        for title in ("", " ", "first\nsecond", "a" * 101):
            with self.assertRaises(ValueError):
                confirmation(title)
