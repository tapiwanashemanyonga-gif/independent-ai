package ai.independent.app

import org.junit.Assert.assertEquals
import org.junit.Test

class ProjectFoundationTest {
    @Test
    fun applicationHasExpectedProductName() {
        assertEquals("Independent AI", AppIdentity.NAME)
    }
}
